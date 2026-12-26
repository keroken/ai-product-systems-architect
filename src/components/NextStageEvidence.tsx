import { Card, Link, Text } from "@/design-system/components";
import { Section } from "./Section";
import { NextStageEvaluation } from "./NextStageEvaluation";

const paths = [
  { title: "Repository foundation", stages: ["Canonical tokens and component contracts", "Generated CSS and JSON manifest", "Shared React registry and portfolio"] },
  { title: "Agent composition", stages: ["Read-only MCP design context", "JSON proposal and shared validator", "Registry renderer and human review"] },
  { title: "Figma interoperability", stages: ["Repository variable export", "Figma variable readback and design context", "Validated React specimen"] },
];

const decisions = [
  { title: "Semantic roles across identities", detail: "Vancouver, Editorial and Tokyo use the same component implementation with independently resolved light and dark mappings.", tradeoff: "Each new identity requires token maintenance and contrast verification." },
  { title: "Bounded JSON surface", detail: "The validator permits registered components, safe internal links, known props and bounded text and tree sizes. The renderer uses the actual React registry.", tradeoff: "The allowlist deliberately limits composition expressiveness. Valid data still needs a task and usability review." },
  { title: "Repository-authoritative interoperability", detail: "Figma variables are exported from the repository and checked by readback. The retrieved card design context is converted into a validated React specimen.", tradeoff: "Separate collections work within the Starter plan. Synchronization is an explicit verification step, and Code Connect remains outside the demonstrated workflow." },
];

export function NextStageEvidence() {
  return <>
    <Section id="nextstage-evaluation" eyebrow="Controlled evaluation" title="Does explicit composition context help agents?" className="scroll-mt-24 border-y border-border bg-surface">
      <div className="grid gap-4 md:grid-cols-2">
        <Card><Text as="h3" variant="heading">Component guidance</Text><Text tone="secondary" className="mt-3">Task brief, JSON envelope, component intentions, examples and semantic guidance.</Text></Card>
        <Card><Text as="h3" variant="heading">Guidance + contract</Text><Text tone="secondary" className="mt-3">The same inputs with the exact versioned machine-readable composition contract.</Text></Card>
      </div>
      <Text className="mt-6 max-w-3xl" tone="secondary">The protocol pairs six fictional UI tasks across three independent repetitions per condition, separates a four-session pilot, and uses the same validator and correction budget. This exploratory comparison measures contract validity and task completion in a specific client and model configuration.</Text>
      <NextStageEvaluation />
    </Section>
    <Section eyebrow="Technical model" title="Three paths through a shared implementation" description="The repository is the source of truth for token values, component definitions and composition rules. The paths below describe the implemented personal project.">
      <div className="grid gap-5 lg:grid-cols-3">
        {paths.map(path => <Card key={path.title}>
          <Text as="h3" variant="heading">{path.title}</Text>
          <ol className="mt-5 space-y-3">
            {path.stages.map((stage, index) => <li key={stage}>
              {index > 0 && <span aria-hidden="true" className="mb-3 block text-center text-accent">↓</span>}
              <div className="rounded-md border border-border bg-background p-4 text-sm leading-6">{stage}</div>
            </li>)}
          </ol>
        </Card>)}
      </div>
    </Section>
    <Section eyebrow="Architecture rationale" title="Design choices and trade-offs" className="border-y border-border bg-surface">
      <div className="grid gap-4 md:grid-cols-3">
        {decisions.map(decision => <Card key={decision.title}>
          <Text as="h3" variant="heading">{decision.title}</Text>
          <Text className="mt-4" tone="secondary">{decision.detail}</Text>
          <Text className="mt-4 border-t border-border pt-4" tone="secondary">{decision.tradeoff}</Text>
        </Card>)}
      </div>
    </Section>
    <Section eyebrow="Working system" title="Inspect the platform in action">
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["/design-system/foundations", "Foundations", "Canonical tokens and six theme/appearance combinations."],
          ["/design-system/components", "Components", "Eight shared primitives and their usage contracts."],
          ["/design-system/patterns", "Patterns", "Production patterns dogfooded in this portfolio."],
          ["/design-system/lab", "AI Lab", "Validated compositions, rejection feedback and a recorded local agent workflow."],
          ["/design-system/figma", "Design-to-code", "Variable readback and a single verified specimen comparison."],
          ["/design-system/quality", "Quality evidence", "Selected automated checks and their verification scope."],
        ].map(([href, title, description]) => <Card key={href}>
          <Text as="h3" variant="heading">{title}</Text>
          <Text tone="secondary" className="mt-3">{description}</Text>
          <div className="mt-4"><Link href={href} variant="secondary">Explore {title}</Link></div>
        </Card>)}
      </div>
    </Section>
    <Section eyebrow="Evidence scope" title="What has been verified">
      <div className="grid gap-4 md:grid-cols-2">
        <Card><Text as="h3" variant="heading">Phase 3D verification</Text><Text tone="secondary" className="mt-3">The main CI run passed 1,244 checks including 96 selected axe checks and 60 byte-identical screenshot comparisons. Full screen-reader and accessibility conformance testing remains outstanding.</Text><div className="mt-4"><Link href="https://github.com/keroken/ai-product-systems-architect/actions/runs/50734098304" variant="text">View Phase 3D CI run</Link></div></Card>
        <Card><Text as="h3" variant="heading">Observed agent workflow</Text><Text tone="secondary" className="mt-3">A real Codex MCP client corrected a fictional volunteer-roster proposal twice before acceptance. The Lab also contains a separately labeled seeded negative-test replay. The observed run demonstrates the correction workflow.</Text><div className="mt-4"><Link href="/design-system/lab" variant="text">Inspect the recorded workflow</Link></div></Card>
      </div>
    </Section>
  </>;
}
