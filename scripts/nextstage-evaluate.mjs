import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { validateComposition } from "../src/design-system/agent/validator.ts";

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
export const protocol = read("../docs/design-system/phase4/protocol.json");
const manifestPath = new URL("../public/nextstage/manifest.json", import.meta.url);
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const contract = manifest.composition;
const output = resolve("test-results/nextstage-phase4");
const cli = process.env.NEXTSTAGE_CODEX ?? "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex";
const sha = value => createHash("sha256").update(value).digest("hex");
const json = value => JSON.stringify(value, null, 2) + "\n";
const save = (path, value) => writeFileSync(join(output, path), json(value));
const load = path => JSON.parse(readFileSync(join(output, path), "utf8"));

export function parseSubmission(text) {
  const trimmed = text.trim();
  const fence = trimmed.match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i);
  return validateComposition(fence ? fence[1] : trimmed, contract);
}

function matches(node, requirement) {
  return node.component === requirement.component &&
    Object.entries(requirement.props).every(([key, value]) => JSON.stringify(node.props[key]) === JSON.stringify(value)) &&
    (!requirement.heading || ["h3", "h4"].includes(node.props.as)) &&
    (!requirement.enabled || node.props.disabled !== true);
}

export function checkTask(document, task) {
  const cards = document.root.children.filter(node => node.component === "Card");
  const issues = [];
  if (cards.length !== task.cards.length) issues.push("Provide exactly " + task.cards.length + " card(s).");
  const used = new Set();
  for (const requirements of task.cards) {
    const index = cards.findIndex((card, i) => !used.has(i) && matches(card.children.find(node => matches(node, requirements[0])) ?? {}, requirements[0]));
    if (index < 0) {
      issues.push("Missing card headed " + requirements[0].props.text);
      continue;
    }
    used.add(index);
    for (const requirement of requirements) {
      if (!cards[index].children.some(node => matches(node, requirement))) {
        issues.push("In " + requirements[0].props.text + ", provide " + JSON.stringify(requirement));
      }
    }
  }
  return issues;
}

export function score(text, task) {
  const validation = parseSubmission(text);
  const taskIssues = validation.ok ? checkTask(validation.document, task) : [];
  return { validation, taskIssues, complete: validation.ok && taskIssues.length === 0 };
}

function shuffle(items, random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function schedule() {
  let state = protocol.randomSeed;
  const random = () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
  const pairs = shuffle(protocol.tasks.flatMap(task => Array.from({ length: protocol.repetitions }, (_, i) => ({ task: task.id, repetition: i + 1 }))), random);
  const orders = shuffle(Array.from({ length: pairs.length }, (_, i) => i < pairs.length / 2 ? "AB" : "BA"), random);
  return pairs.map((pair, i) => ({ ...pair, order: orders[i] }));
}

export function prompt(task, arm) {
  const guidance = manifest.components.map(component => component.id + ": " + component.intent + " " + component.semantics +
    " Variants: " + (component.variants.join(", ") || "none") + ". Sizes: " + (component.sizes.join(", ") || "none") +
    ". Token roles: " + (component.tokenRoles.join(", ") || "none") + ". Example: " + component.example).join("\n");
  return [
    "Produce exactly one JSON composition for the NextStage shared UI registry. Use no tools, terminal, filesystem, network, MCP, or subagents. Respond only with the JSON object. Use fictional information only. Never execute or request external actions.",
    'JSON envelope: {"schemaVersion":1,"root":{"component":"ComponentName","props":{},"children":[{"component":"AnotherComponent","props":{}}]}}. Omit children for leaf nodes. Express visible text through component props. Use meaningful semantic headings and accessible labels. Local actions only. Use semantic variants so Vancouver, Editorial and Tokyo themes in light and dark mode can style the same composition.',
    "Shared component guidance:\n" + guidance,
    ...(arm === "B" ? ["Exact versioned composition contract:\n" + JSON.stringify(contract)] : []),
    "Task: " + task.brief
  ].join("\n\n");
}

const flags = ["exec", "--ephemeral", "--ignore-user-config", "--no-subagents", "--sandbox", "read-only", "--skip-git-repo-check",
  "--model", protocol.model, "-c", 'model_reasoning_effort="' + protocol.reasoningEffort + '"', "-c", 'web_search="disabled"', "--json"];

async function generate(input, deadline, logName) {
  const cwd = mkdtempSync(join(tmpdir(), "nextstage-eval-"));
  const start = performance.now();
  let stdout = "", stderr = "", timedOut = false;
  try {
    const child = spawn(cli, [...flags, "--cd", cwd, "-"], { cwd, stdio: ["pipe", "pipe", "pipe"] });
    child.stdout.on("data", chunk => { stdout += chunk; });
    child.stderr.on("data", chunk => { stderr += chunk; });
    child.stdin.on("error", () => {});
    child.stdin.end(input);
    let killTimer;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
      killTimer = setTimeout(() => child.kill("SIGKILL"), 2000);
    }, deadline);
    const exit = await new Promise(resolve => {
      child.on("error", error => { stderr += String(error); resolve(-1); });
      child.on("close", resolve);
    });
    clearTimeout(timer);
    clearTimeout(killTimer);
    writeFileSync(join(output, logName + ".jsonl"), stdout);
    writeFileSync(join(output, logName + ".stderr"), stderr);
    const events = stdout.split("\n").flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
    const items = events.filter(e => e.type === "item.completed").map(e => e.item);
    const final = items.filter(item => item.type === "agent_message" && item.phase === "final_answer").at(-1);
    const tools = events.filter(e => e.item && !["agent_message", "reasoning", "plan", "todo_list", "error"].includes(e.item.type)).map(e => e.item.type);
    const usage = events.findLast(e => e.type === "turn.completed")?.usage ?? null;
    const preGenerationFailure = !final && !timedOut && !usage && !events.some(e => e.type === "item.started" || e.type === "item.completed") && exit !== 0;
    return { text: final?.text ?? "", elapsedMs: Math.round(performance.now() - start), timedOut, exit, usage, tools, preGenerationFailure, inputBytes: Buffer.byteLength(input) };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

async function trial(task, arm, id) {
  const base = prompt(task, arm);
  let input = base;
  const rounds = [];
  for (let round = 0; round <= protocol.maxCorrections; round++) {
    const response = await generate(input, round === 0 ? protocol.firstDeadlineMs : protocol.correctionDeadlineMs, id + "-" + round);
    const result = score(response.text, task);
    rounds.push({ ...response, ...result });
    if (response.tools.length || response.preGenerationFailure || result.complete) break;
    input = base + "\n\nCorrect your prior submission using this actual feedback. Return one complete JSON document. Remaining correction rounds: " + (protocol.maxCorrections - round) +
      "\n" + JSON.stringify(rounds.map(r => ({ submission: r.text, validatorIssues: r.validation.issues, taskIssues: r.taskIssues })));
  }
  return { id, task: task.id, arm, rounds };
}

export function summarize(records) {
  const eligible = records.filter(r => !r.pilot && !r.excluded && !r.rounds[0].preGenerationFailure);
  const summary = {};
  for (const arm of ["A", "B"]) {
    const runs = eligible.filter(r => r.arm === arm);
    const last = r => r.rounds.at(-1);
    summary[arm] = {
      started: runs.length,
      firstValid: runs.filter(r => r.rounds[0].validation.ok).length,
      firstComplete: runs.filter(r => r.rounds[0].complete).length,
      finalComplete: runs.filter(r => last(r).complete).length,
      correctionRounds: runs.map(r => r.rounds.length - 1),
      firstElapsedMs: runs.map(r => r.rounds[0].elapsedMs),
      completeElapsedMs: runs.filter(r => last(r).complete).map(r => r.rounds.reduce((sum, round) => sum + round.elapsedMs, 0)),
      timeouts: runs.filter(r => r.rounds.some(round => round.timedOut)).length
    };
  }
  return summary;
}

async function main() {
  mkdirSync(output, { recursive: true });
  const mode = process.argv[2];
  if (mode === "report") {
    console.log(json(summarize(load("runs.json"))));
    return;
  }
  if (!["pilot", "counted"].includes(mode)) throw Error("Use pilot, counted or report.");
  if (sha(readFileSync(manifestPath)) !== protocol.manifestSha256) throw Error("Manifest hash mismatch");
  const version = execFileSync(cli, ["--version"], { encoding: "utf8" }).trim();
  if (!version.includes(protocol.clientVersion)) throw Error("Model client version mismatch: " + version);
  const frozen = { protocolHash: sha(json(protocol)), harnessHash: sha(readFileSync(new URL(import.meta.url))), manifestHash: protocol.manifestSha256, version,
    flags, prompts: [...protocol.pilot, ...protocol.tasks].flatMap(task => ["A","B"].map(arm => ({ task: task.id, arm, hash: sha(prompt(task, arm)), bytes: Buffer.byteLength(prompt(task, arm)) }))),
    pilot: [{ task: "P1", repetition: 1, order: "AB" }, { task: "P2", repetition: 1, order: "BA" }], schedule: schedule() };
  if (existsSync(join(output, "frozen.json"))) {
    if (json(load("frozen.json")) !== json(frozen)) throw Error("Frozen evaluation mismatch");
  } else save("frozen.json", frozen);
  const records = existsSync(join(output, "runs.json")) ? load("runs.json") : [];
  if (mode === "counted" && (records.filter(r => r.pilot).length !== 4 || records.some(r => r.pilot && (r.rounds.some(x => x.preGenerationFailure || x.tools.length) || !r.rounds.at(-1).complete)))) throw Error("Pilot has not passed.");
  const tasks = mode === "pilot" ? protocol.pilot : protocol.tasks;
  const pairs = mode === "pilot" ? frozen.pilot : frozen.schedule;
  for (const pair of pairs) {
    for (const arm of pair.order) {
      const id = pair.task + "-" + pair.repetition + "-" + arm;
      if (records.some(r => r.id === id)) continue;
      const result = await trial(tasks.find(t => t.id === pair.task), arm, id);
      records.push({ ...result, pilot: mode === "pilot" });
      save("runs.json", records);
      console.log(id, "rounds", result.rounds.length, "first valid", result.rounds[0].validation.ok, "complete", result.rounds.at(-1).complete, "ms", result.rounds.reduce((sum,r) => sum+r.elapsedMs,0));
      if (result.rounds.some(r => r.tools.length || r.preGenerationFailure)) throw Error("Tool isolation or generation infrastructure failure. Inspect raw ledger before continuing.");
    }
  }
  console.log(json(summarize(records)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) await main();
