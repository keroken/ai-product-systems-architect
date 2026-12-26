import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSubmission, score, schedule, summarize, protocol, prompt } from "../scripts/nextstage-evaluate.mjs";

function fixture(task) {
  return { schemaVersion: 1, root: { component: "Container", props: {}, children: task.cards.map(card => ({
    component: "Card", props: {}, children: card.map(requirement => ({
      component: requirement.component, props: { ...requirement.props, ...(requirement.heading ? { as: "h3", variant: "heading" } : {}) }
    }))
  })) } };
}

test("all frozen evaluation tasks are feasible under the actual validator", () => {
  for (const task of [...protocol.tasks, ...protocol.pilot]) {
    assert.equal(score(JSON.stringify(fixture(task)), task).complete, true, task.id);
  }
});

test("strict single document submission rules", () => {
  const text = JSON.stringify(fixture(protocol.tasks[0]));
  assert.equal(parseSubmission(text).ok, true);
  assert.equal(parseSubmission("```json\n" + text + "\n```").ok, true);
  for (const bad of ["Here you go: " + text, text + text, "{", "", "```json\n" + text + "\n```\nDone"]) {
    assert.equal(parseSubmission(bad).ok, false);
  }
});

test("validator success and task success remain distinct", () => {
  const task = protocol.tasks[0];
  const doc = fixture(task);
  doc.root.children[0].children[0].props.as = "p";
  const result = score(JSON.stringify(doc), task);
  assert.equal(result.validation.ok, true);
  assert.equal(result.complete, false);
  assert.ok(result.taskIssues.length);
});

test("18 pairs cover every task three times, balanced order and deterministic allocation", () => {
  const pairs = schedule();
  assert.equal(pairs.length, 18);
  assert.equal(pairs.filter(pair => pair.order === "AB").length, 9);
  assert.equal(new Set(pairs.map(pair => pair.task + pair.repetition)).size, 18);
  assert.deepEqual(pairs, schedule());
  assert.equal(protocol.tasks.every(task => pairs.filter(pair => pair.task === task.id).length === 3), true);
});

test("denominators include started failures but exclude pilot and pre-generation failures", () => {
  const task = protocol.tasks[0];
  const valid = score(JSON.stringify(fixture(task)), task);
  const invalid = score("", task);
  const round = result => ({ ...result, elapsedMs: 100, timedOut: !result.complete });
  const records = [
    { arm: "A", rounds: [round(valid)] },
    { arm: "A", rounds: [round(invalid), round(valid)] },
    { arm: "A", rounds: [round(invalid)] },
    { arm: "A", pilot: true, rounds: [round(valid)] },
    { arm: "A", rounds: [{...round(invalid), preGenerationFailure: true}] },
    { arm: "B", rounds: [round(valid)] }
  ];
  const report = summarize(records);
  assert.equal(report.A.started, 3);
  assert.equal(report.A.firstValid, 1);
  assert.equal(report.A.finalComplete, 2);
  assert.equal(report.A.timeouts, 2);
  assert.equal(report.B.started, 1);
});

test("both arms share exactly the same task and guidance", () => {
  const task = protocol.tasks[1];
  const a = prompt(task, "A"), b = prompt(task, "B");
  assert.equal(b.replace(/\n\nExact versioned composition contract:\n[^\n]+/, ""), a);
});

test("public evaluation evidence recomputes from sanitized run ledger", async () => {
  const { readFileSync } = await import("node:fs");
  const { createHash } = await import("node:crypto");
  const report = JSON.parse(readFileSync(new URL("../public/nextstage/evidence/phase4-evaluation.json", import.meta.url)));
  assert.equal(report.manifestSha256, protocol.manifestSha256);
  assert.equal(report.frozen.protocolHash, createHash("sha256").update(JSON.stringify(protocol, null, 2) + "\n").digest("hex"));
  assert.equal(report.frozen.harnessHash, createHash("sha256").update(readFileSync(new URL("../scripts/nextstage-evaluate.mjs", import.meta.url))).digest("hex"));
  assert.deepEqual(report.frozen.schedule, schedule());
  const counted = report.runLedger.filter(run => !run.pilot && !run.excluded && !run.rounds[0].preGenerationFailure);
  assert.equal(counted.length, report.countedSessions);
  assert.equal(new Set(report.runLedger.map(run => run.id)).size, report.runLedger.length);
  assert.equal(report.runLedger.filter(run => run.pilot).length, report.pilotSessions);
  for (const arm of ["A", "B"]) {
    const runs = counted.filter(run => run.arm === arm);
    const summary = report.arms[arm];
    assert.equal(summary.started, runs.length);
    assert.equal(summary.firstValid, runs.filter(run => run.rounds[0].valid).length);
    assert.equal(summary.firstComplete, runs.filter(run => run.rounds[0].complete).length);
    assert.equal(summary.finalComplete, runs.filter(run => run.rounds.at(-1).complete).length);
    for (const run of runs) {
      assert.ok(run.rounds.length <= protocol.maxCorrections + 1);
      assert.equal(run.rounds.every(round => round.toolEventCount === 0), true);
      assert.equal(run.rounds.every(round => /^[0-9a-f]{64}$/.test(round.submissionSha256)), true);
    }
  }
  for (const proposal of report.selectedProposals) {
    const run = report.runLedger.find(run => run.id === proposal.runId);
    assert.equal(proposal.submissionSha256, run.rounds[proposal.round].submissionSha256);
    assert.equal(score(JSON.stringify(proposal.document), protocol.tasks.find(task => task.id === run.task)).complete, true);
  }
  assert.equal(report.paired.bothValid + report.paired.onlyAValid + report.paired.onlyBValid + report.paired.neitherValid, protocol.tasks.length * protocol.repetitions);
});
