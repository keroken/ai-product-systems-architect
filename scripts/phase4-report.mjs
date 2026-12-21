import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { protocol, score, summarize } from "./nextstage-evaluate.mjs";

const raw = "test-results/nextstage-phase4";
const load = filename => JSON.parse(readFileSync(join(raw, filename), "utf8"));
const hash = value => createHash("sha256").update(value).digest("hex");
const frozen = load("frozen.json");
const records = load("runs.json");
const tasks = new Map([...protocol.pilot, ...protocol.tasks].map(task => [task.id, task]));
const counted = records.filter(run => !run.pilot && !run.excluded && !run.rounds[0].preGenerationFailure);
const median = values => {
  if (!values.length) return null;
  const sorted = [...values].sort((a,b) => a-b);
  return (sorted[Math.floor((sorted.length - 1)/2)] + sorted[Math.floor(sorted.length/2)])/2;
};
const stats = values => ({ median: median(values), min: values.length ? Math.min(...values) : null, max: values.length ? Math.max(...values) : null });
const tally = values => values.reduce((counts, value) => ({ ...counts, [value]: (counts[value] ?? 0) + 1 }), {});
for (const run of records) {
  for (const round of run.rounds) {
    const verified = score(round.text, tasks.get(run.task));
    if (JSON.stringify(verified.validation) !== JSON.stringify(round.validation) || verified.complete !== round.complete || JSON.stringify(verified.taskIssues) !== JSON.stringify(round.taskIssues)) throw Error("Scoring drift for " + run.id);
  }
}
const summary = summarize(records);
const arms = {};
for (const arm of ["A","B"]) {
  const runs = counted.filter(run => run.arm === arm);
  const rounds = runs.flatMap(run => run.rounds);
  const statsForArm = summary[arm];
  arms[arm] = {
    started: statsForArm.started, firstValid: statsForArm.firstValid, firstComplete: statsForArm.firstComplete, finalComplete: statsForArm.finalComplete,
    correctionDistribution: tally(statsForArm.correctionRounds), timeouts: statsForArm.timeouts,
    firstElapsedMs: stats(statsForArm.firstElapsedMs),
    completeElapsedMs: stats(statsForArm.completeElapsedMs),
    issueCodes: tally(rounds.flatMap(round => round.validation.issues.map(issue => issue.code))),
    usage: { requests: rounds.length, withUsage: rounds.filter(round => round.usage).length, inputTokens: rounds.reduce((sum,round) => sum+(round.usage?.input_tokens ?? 0),0), outputTokens: rounds.reduce((sum,round) => sum+(round.usage?.output_tokens ?? 0),0) },
    registeredPrimitives: [...new Set(rounds.filter(round => round.validation.ok).flatMap(round => {
      function components(node) { return [node.component, ...(node.children ?? []).flatMap(components)]; }
      return components(round.validation.document.root);
    }))].sort(),
    tasks: protocol.tasks.map(task => {
      const group = runs.filter(run => run.task === task.id);
      return { task: task.id, started: group.length, firstValid: group.filter(run => run.rounds[0].validation.ok).length, firstComplete: group.filter(run => run.rounds[0].complete).length, finalComplete: group.filter(run => run.rounds.at(-1).complete).length };
    })
  };
}
const paired = { bothValid: 0, onlyAValid: 0, onlyBValid: 0, neitherValid: 0, bothComplete: 0, completeElapsedMs: { A: [], B: [] } };
for (const pair of frozen.schedule) {
  const a = counted.find(run => run.id === pair.task + "-" + pair.repetition + "-A");
  const b = counted.find(run => run.id === pair.task + "-" + pair.repetition + "-B");
  if (!a || !b) continue;
  const av = a.rounds[0].validation.ok, bv = b.rounds[0].validation.ok;
  paired[av && bv ? "bothValid" : av ? "onlyAValid" : bv ? "onlyBValid" : "neitherValid"]++;
  if (a.rounds.at(-1).complete && b.rounds.at(-1).complete) {
    paired.bothComplete++;
    paired.completeElapsedMs.A.push(a.rounds.reduce((sum,r) => sum+r.elapsedMs,0));
    paired.completeElapsedMs.B.push(b.rounds.reduce((sum,r) => sum+r.elapsedMs,0));
  }
}
paired.completeElapsedMs = { A: stats(paired.completeElapsedMs.A), B: stats(paired.completeElapsedMs.B) };
const browserPath = join(raw,"browser-report.json");
const browser = existsSync(browserPath) ? load("browser-report.json") : null;
const rubricDimensions = ["Task intent and information hierarchy", "Semantic appropriateness", "Usability of controls", "Visual consistency and readability", "Clarity of human review"];
let humanReview = { status: "pending", rubricDimensions, scoreRange: [0, 10] };
if (existsSync(join(raw, "human-scores.json"))) {
  const { reviewer, scores } = load("human-scores.json");
  if (typeof reviewer !== "string" || !reviewer.trim()) throw Error("Record the human reviewer's name.");
  const key = load("review-key.json");
  const reviews = key.map(entry => {
    const dimensions = rubricDimensions.map(dimension => {
      const value = scores[entry.reviewId + ": " + dimension];
      if (!["0", "1", "2", 0, 1, 2].includes(value)) throw Error("Missing or invalid human score for " + entry.reviewId);
      return Number(value);
    });
    const run = counted.find(run => run.id === entry.id);
    if (!run) throw Error("Review key has unknown run");
    return { runId: run.id, arm: run.arm, dimensions, total: dimensions.reduce((sum, value) => sum + value, 0) };
  });
  humanReview = {
    status: "complete", reviewer, rubricDimensions, scoreRange: [0, 10], reviews,
    arms: Object.fromEntries(["A","B"].map(arm => {
      const results = reviews.filter(review => review.arm === arm);
      return [arm, { scored: results.length, totals: stats(results.map(review => review.total)) }];
    }))
  };
}
const report = {
  schemaVersion: 1, model: protocol.model, clientVersion: protocol.clientVersion, baseCommit: protocol.baseCommit,
  manifestSha256: protocol.manifestSha256, frozen, plannedCountedSessions: 36,
  pilotSessions: records.filter(run => run.pilot).length,
  countedSessions: counted.length, arms, paired,
  taskDefinitions: protocol.tasks,
  runLedger: records.map(run => ({
    id: run.id, task: run.task, arm: run.arm, pilot: run.pilot, excluded: Boolean(run.excluded),
    rounds: run.rounds.map(round => ({
      submissionSha256: hash(round.text), valid: round.validation.ok, complete: round.complete,
      issueCodes: round.validation.issues.map(issue => issue.code), taskIssueCount: round.taskIssues.length, nodeCount: round.validation.nodeCount,
      elapsedMs: round.elapsedMs, inputBytes: round.inputBytes, usage: round.usage, timedOut: round.timedOut, exit: round.exit,
      preGenerationFailure: round.preGenerationFailure, toolEventCount: round.tools.length
    }))
  })),
  selectedProposals: counted.filter(run => ["T1-1-A", "T1-1-B"].includes(run.id) && run.rounds.at(-1).validation.ok).map(run => ({
    runId: run.id, round: run.rounds.length - 1, submissionSha256: hash(run.rounds.at(-1).text),
    document: run.rounds.at(-1).validation.document
  })),
  browser: browser ? {
    uniqueDocuments: Object.keys(browser.documents).length,
    uniqueFinalDocuments: Object.values(browser.documents).filter(refs=>refs.some(ref=>ref.phase==="final")).length,
    checks: browser.checks.length, passed: browser.checks.filter(check=>check.pass).length,
    axeChecks: browser.checks.filter(check=>check.name==="selected axe checks").length,
    axeViolations: browser.violations.length, errors: browser.errors.length, screenshots: browser.screenshots.length,
    failedChecks: browser.checks.filter(check=>!check.pass),
    byArm: Object.fromEntries(["A","B"].map(arm => {
      const hashes = new Set(Object.entries(browser.documents).filter(([,refs]) => refs.some(ref => ref.id.endsWith("-"+arm))).map(([key])=>key));
      const checks = browser.checks.filter(check => hashes.has(check.scope.split("/")[0]));
      return [arm, { uniqueDocuments: hashes.size, checks: checks.length, passed: checks.filter(check=>check.pass).length, axeChecks: checks.filter(check=>check.name==="selected axe checks").length }];
    })),
  } : null,
  humanReview
};
const destination = "public/nextstage/evidence/phase4-evaluation.json";
const serialized = JSON.stringify(report, null, 2) + "\n";
if (process.argv.includes("--write")) writeFileSync(destination, serialized);
else if (process.argv.includes("--check")) {
  if (readFileSync(destination,"utf8") !== serialized) throw Error("Public report drift");
  console.log("Public report matches original session and browser artifacts.");
} else console.log(JSON.stringify({ arms, paired, browser: report.browser }, null, 2));
