import type { Metadata } from "next";
import { Card, Container, Link, Status, Text } from "@/design-system/components";
import report from "../../../../public/nextstage/evidence/agent-run.json";
import codexReport from "../../../../public/nextstage/evidence/codex-run-2026-12-21.json";
import { Lab } from "./lab";
export const metadata:Metadata={title:"NextStage AI Lab",alternates:{canonical:"/design-system/lab"}};
export default function LabPage(){
  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">AI Lab</Text>
    <Text tone="secondary" className="mt-4 max-w-3xl">From design intent to verifiable UI. Agents read the NextStage contract, propose structured compositions and receive actionable validation feedback before rendering.</Text>
    <div className="mt-8 grid gap-3 sm:grid-cols-3">
      {[
        ["1. Context","Versioned components, semantic tokens and allowed composition rules."],
        ["2. Proposal","An agent supplies JSON, not arbitrary code or styling."],
        ["3. Validation","Only a passing document reaches the shared component renderer."],
      ].map(([title,description])=><Card key={title}><Text variant="label">{title}</Text><Text tone="secondary" className="mt-2">{description}</Text></Card>)}
    </div>
    <Lab/>
    <section className="mt-16 border-t border-border pt-10">
      <Text as="h2" variant="heading">Recorded agent-assisted workflow</Text>
      <Text tone="secondary" className="mt-3 max-w-3xl">{report.method}</Text>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Card><Text variant="label">Seeded negative test</Text><div className="mt-3"><Status variant="attention">Rejected · {report.draftResult.issues.length} issues</Status></div>{report.draftResult.issues.map(issue=><Text key={issue.path} tone="secondary" className="mt-3">{issue.code}: {issue.message}</Text>)}</Card>
        <Card><Text variant="label">Corrected composition</Text><div className="mt-3"><Status variant="positive">Accepted · {report.correctedResult.nodeCount} nodes</Status></div><Text tone="secondary" className="mt-3">Added a visible review-note label and selected a supported button variant.</Text><Link href="/nextstage/evidence/agent-run.json" download>Download protocol trace</Link></Card>
      </div>
      <details className="mt-5"><summary className="cursor-pointer font-semibold">Run provenance</summary><Text tone="secondary" className="mt-3">{report.recordedDate} · {report.author}</Text><Text className="mt-2">Task: {report.prompt}</Text><Text variant="label" className="mt-3">Manifest SHA-256</Text><pre className="mt-2">{report.manifestSha256}</pre></details>
      <Card className="mt-6">
        <Text as="h3" variant="heading">Recorded Codex client run</Text>
        <Text tone="secondary" className="mt-3">A fresh Codex session used the local MCP tools to compose a review card for a fictional volunteer roster. Validation identified three issues in the first proposal and one in the second. The third passed.</Text>
        <div className="mt-4 flex flex-wrap gap-3"><Status variant="positive">Accepted · 7 nodes</Status><Status variant="neutral">2 corrections</Status></div>
        <Text tone="secondary" className="mt-3">{codexReport.recordedDate} · {codexReport.model}. Load the accepted proposal in the editor or inspect the tool calls, including the separate deliberate rejection probe.</Text>
        <div className="mt-4 flex flex-wrap gap-4"><Link href="/nextstage/evidence/codex-run-2026-12-21.json" download>Download Codex trace</Link><Link href="/nextstage/evidence/codex-final-2026-12-21.json" download>Download accepted JSON</Link></div>
      </Card>
    </section>
    <section className="mt-14"><Text as="h2" variant="heading">Connect an external agent</Text><Text tone="secondary" className="mt-3 max-w-3xl">NextStage provides a read-only local MCP adapter for component discovery, token inspection, context retrieval and composition validation. No remote server, API key or automatic deployment is required. Use the CLI or local agent integration from the source repository.</Text><pre className="mt-4">node scripts/nextstage-mcp.mjs</pre><Text tone="secondary" className="mt-3">This page is the deterministic client-side lab, not a live language-model service.</Text></section>
  </Container>;
}
