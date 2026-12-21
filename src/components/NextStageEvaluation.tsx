import { Card, Link, Text } from "@/design-system/components";
import evaluation from "../../public/nextstage/evidence/phase4-evaluation.json";

const { A, B } = evaluation.arms;
const humanReview = evaluation.humanReview as {
  status: string;
  arms?: Record<"A" | "B", { scored: number; totals: { median: number | null } }>;
};
const percentage = (value: number, total: number) => total ? (value / total * 100).toFixed(1) : "0.0";
const seconds = (milliseconds: number | null) => milliseconds === null ? "—" : (milliseconds / 1000).toFixed(1) + " s";
const rateDifference = Number(percentage(B.firstValid, B.started)) - Number(percentage(A.firstValid, A.started));
const conditions = [
  { name: "Component guidance", data: A },
  { name: "Guidance + composition contract", data: B },
];

export function NextStageEvaluation() {
  return <div className="mt-8 space-y-6">
    <Card>
      <Text as="h3" variant="heading">First-pass contract validity</Text>
      <Text tone="secondary" className="mt-2">{evaluation.countedSessions} started counted sessions · {evaluation.pilotSessions} separately excluded pilot sessions</Text>
      <div className="mt-6 space-y-5">
        {conditions.map(({ name, data }) => <div key={name}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold">{name}</span>
            <span className="font-semibold tabular-nums">{data.firstValid}/{data.started} ({percentage(data.firstValid, data.started)}%)</span>
          </div>
          <div aria-hidden="true" className="mt-2 h-3 rounded-sm bg-muted/25">
            <div className="h-full rounded-sm bg-accent" style={{ width: percentage(data.firstValid, data.started) + "%" }} />
          </div>
        </div>)}
      </div>
      <Text className="mt-6" tone="secondary">Observed difference of {rateDifference.toFixed(1)} percentage points (contract-guided minus guidance-only). Matched pairs with both valid: {evaluation.paired.bothValid}; only guidance valid: {evaluation.paired.onlyAValid}; only contract valid: {evaluation.paired.onlyBValid}; neither valid: {evaluation.paired.neitherValid}.</Text>
    </Card>
    <div className="grid gap-4 md:grid-cols-2">
      {conditions.map(({ name, data }) => <Card key={name}>
        <Text as="h3" variant="heading">{name}</Text>
        <dl className="mt-4 space-y-3 text-sm">
          {[
            ["First-pass task completion", data.firstComplete + "/" + data.started],
            ["Final task completion", data.finalComplete + "/" + data.started],
            ["Median time to first submission", seconds(data.firstElapsedMs.median)],
            ["Runs requiring correction", data.started - ((data.correctionDistribution as Record<string, number>)["0"] ?? 0)],
            ["Timeouts", data.timeouts],
          ].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-2 border-t border-border pt-3"><dt className="text-muted">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>)}
        </dl>
      </Card>)}
    </div>
    <Card>
      <Text as="h3" variant="heading">Variation by task</Text>
      <Text tone="secondary" className="mt-2">First-pass valid submissions across three repetitions per task. A uses component guidance; B adds the composition contract.</Text>
      <table className="mt-4 w-full table-fixed text-left text-sm">
        <thead><tr className="border-b border-border"><th scope="col" className="w-1/2 pb-3 pr-2">Task</th><th scope="col" aria-label="A, component guidance" className="pb-3 pr-2"><span className="sm:hidden">A</span><span className="hidden sm:inline">Guidance</span></th><th scope="col" aria-label="B, guidance plus contract" className="pb-3"><span className="sm:hidden">B</span><span className="hidden sm:inline">+ Contract</span></th></tr></thead>
        <tbody>{evaluation.taskDefinitions.map((task, i) => <tr key={task.id} className="border-b border-border">
          <th scope="row" className="py-3 pr-2 font-medium">{task.title}</th>
          <td className="py-3 tabular-nums">{A.tasks[i].firstValid}/{A.tasks[i].started}</td>
          <td className="py-3 tabular-nums">{B.tasks[i].firstValid}/{B.tasks[i].started}</td>
        </tr>)}</tbody>
      </table>
      <Text tone="secondary" className="mt-4">Every contract-guided first-pass rejection was on a select-containing task. The model supplied value/label objects, while the validator requires distinct text strings. All nine recovered after validator feedback. This identifies an under-specified option representation in the current contract.</Text>
      <Text tone="secondary" className="mt-4">Among {evaluation.paired.bothComplete} pairs completing both tasks, median generation and correction time was {seconds(evaluation.paired.completeElapsedMs.A.median)} with guidance and {seconds(evaluation.paired.completeElapsedMs.B.median)} with the contract.</Text>
    </Card>
    <Card>
      <Text as="h3" variant="heading">Verification and limitations</Text>
      <Text tone="secondary" className="mt-3">The study used {evaluation.model} through Codex CLI {evaluation.clientVersion} at low reasoning effort. Independent initial requests used the same guidance, task wording, read-only conditions and correction limits. Corrections received actual validator or checklist feedback. The additional contract context is part of the tested intervention.</Text>
      {evaluation.browser && <Text tone="secondary" className="mt-3">Accepted first/final compositions were rendered through the existing registry. {evaluation.browser.uniqueDocuments} distinct documents received narrow and desktop checks, with {evaluation.browser.uniqueFinalDocuments} final documents also checked across all six appearance combinations. {evaluation.browser.passed} of {evaluation.browser.checks} browser assertions passed, including {evaluation.browser.axeChecks} selected axe checks. Recorded axe violations: {evaluation.browser.axeViolations}; browser errors: {evaluation.browser.errors}.</Text>}
      <Text tone="secondary" className="mt-3">{humanReview.status === "complete" && humanReview.arms
        ? `A single blinded human reviewer scored ${humanReview.arms.A.scored} guidance-only and ${humanReview.arms.B.scored} contract-guided proposals. The median rubric totals were ${humanReview.arms.A.totals.median}/10 and ${humanReview.arms.B.totals.median}/10, respectively.`
        : "Blind human quality scoring is pending."} The small repeated-task sample explores a specific named model and contract. The model serving snapshot and monetary cost were not independently measured. Broader productivity, statistical generalization and complete accessibility conformance remain outside this evidence.</Text>
      <div className="mt-5"><Link href="/nextstage/evidence/phase4-evaluation.json" variant="secondary" download>Download evaluation evidence (JSON)</Link></div>
    </Card>
  </div>;
}
