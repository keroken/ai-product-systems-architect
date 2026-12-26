import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, copyFile, access, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const runIndex = args.indexOf("--run");
const runId = runIndex >= 0 ? args[runIndex + 1] : null;
const apply = args.includes("--apply");
const allowedArgs = new Set(["--run", runId, ...(apply ? ["--apply"] : [])]);

function usage() {
  console.log(`Usage: pnpm visual:baseline:update --run <workflow-run-id> [--apply]

Downloads the run's nextstage-quality artifact and stages failed screenshots in
test-results/nextstage-baseline-review/<run-id>/. Add --apply to copy only those
screenshots into the baseline set. Baseline-pending screenshots are never added.`);
}

if (args.includes("--help") || args.includes("-h")) {
  usage();
  process.exit(0);
}

if (!runId || !/^\d+$/.test(runId) || args.some((arg) => !allowedArgs.has(arg))) {
  usage();
  process.exit(2);
}

const artifactDir = await mkdtemp(path.join(os.tmpdir(), "nextstage-quality-"));
const baselineDir = path.resolve("tests/visual-baselines");

try {
  const run = JSON.parse(execFileSync("gh", [
    "run", "view", runId, "--json", "workflowName,event,headSha,status,conclusion",
  ], { encoding: "utf8" }));

  if (run.workflowName !== "NextStage quality") {
    throw new Error(`Run ${runId} is from ${run.workflowName ?? "an unknown workflow"}, not NextStage quality.`);
  }
  if (run.status !== "completed") {
    throw new Error(`Run ${runId} is ${run.status}; wait for it to finish before updating baselines.`);
  }

  execFileSync("gh", ["run", "download", runId, "--name", "nextstage-quality", "--dir", artifactDir], {
    stdio: "inherit",
  });

  const report = JSON.parse(await readFile(path.join(artifactDir, "report.json"), "utf8"));
  const failedNames = new Set(
    report.checks.filter((check) => check.name.startsWith("visual ") && !check.pass)
      .map((check) => check.name.slice("visual ".length)),
  );
  const files = report.visualComparisons
    .filter((comparison) => failedNames.has(comparison.file) && comparison.status !== "baseline pending")
    .map((comparison) => comparison.file);

  if (files.length === 0) {
    console.log(`Run ${runId} has no failed visual comparisons. No baselines changed.`);
  } else {
    for (const file of files) {
      if (path.basename(file) !== file || !/^[a-z0-9-]+\.png$/.test(file)) {
        throw new Error(`Unexpected screenshot name in report: ${file}`);
      }
      await access(path.join(artifactDir, file));
    }

    console.log(`Run ${runId} (${run.headSha}, ${run.conclusion}) has ${files.length} failed visual comparison(s):`);
    for (const file of files) console.log(`  ${file}`);

    if (!apply) {
      const reviewDir = path.resolve("test-results/nextstage-baseline-review", runId);
      await mkdir(reviewDir, { recursive: true });
      for (const file of files) await copyFile(path.join(artifactDir, file), path.join(reviewDir, file));
      console.log(`Review the CI screenshots in ${reviewDir}. Rerun with --apply after approval.`);
    } else {
      const dirty = execFileSync("git", ["status", "--porcelain", "--", "tests/visual-baselines"], { encoding: "utf8" }).trim();
      if (dirty) {
        throw new Error("tests/visual-baselines has existing changes. Review or commit them before applying this update.");
      }

      for (const file of files) {
        await copyFile(path.join(artifactDir, file), path.join(baselineDir, file));
      }
      console.log(`Updated ${files.length} approved baseline(s) from the CI artifact.`);
    }
  }
} catch (error) {
  if (error?.code === "ENOENT" && String(error?.syscall).includes("gh")) {
    console.error("GitHub CLI (gh) is required. Install it and authenticate with gh auth login.");
  } else {
    console.error(error instanceof Error ? error.message : String(error));
  }
  process.exitCode = 1;
} finally {
  await rm(artifactDir, { recursive: true, force: true });
}
