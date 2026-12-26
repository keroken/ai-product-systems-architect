import type { Metadata } from "next";
import { Card, Container, Link, Status, Text } from "@/design-system/components";
export const metadata: Metadata = {title:"NextStage Design System",description:"The original design system behind Kenichi Shinagawa’s portfolio.",alternates:{canonical:"/design-system"}};
export default function DesignSystemPage() {
  return <>
    <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
      <div>
        <Text variant="label" tone="accent">NextStage Design System</Text>
        <h1 className="mt-4 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl">A design system for the next stage.</h1>
        <Text tone="secondary" className="mt-6 max-w-xl">Designed for humans. Structured for AI. Built to evolve. NextStage is the shared UI foundation of this portfolio, with versioned tokens and machine-readable component contracts.</Text>
        <div className="mt-8 flex flex-wrap gap-3"><Link variant="primary" href="/design-system/components" size="lg">Explore components</Link><Link variant="secondary" href="/design-system/foundations" size="lg">View foundations</Link></div>
      </div>
      <div className="ns-preview" data-theme="vancouver" data-mode="system">
        <div className="flex items-center justify-between gap-3"><Text variant="label" tone="secondary">Vancouver · live specimen</Text><Status variant="positive">Foundation</Status></div>
        <div className="my-6 grid min-h-32 grid-cols-7 overflow-hidden rounded-md" aria-label="Vancouver palette">
          {["forest","cedar","moss","coastal-mist","mountain-slate","stone","copper"].map(name=><div key={name} title={name} style={{background:`var(--ns-palette-${name})`}} />)}
        </div>
        <Card><Text as="h2" variant="heading">Shared structure, distinct expression.</Text><Text tone="secondary" className="mt-3">The same React implementation is used here and throughout the site. Presentation is controlled by semantic tokens rather than hard-coded brand colors.</Text><div className="mt-5"><Link href="/design-system/foundations" variant="secondary">Inspect token mappings</Link></div></Card>
      </div>
    </Container>
    <section className="border-t border-border py-16">
      <Container>
        <Text as="h2" variant="display">One system, multiple consumers</Text>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["Design intent","Canonical palette, semantic roles, variants and usage rules."],
            ["Versioned contracts","One generated CSS and JSON context for the public gallery, React APIs and future agents."],
            ["Verified implementation","Token references, component contract checks and selected contrast pairs are checked before release."],
          ].map(([title,desc])=><Card key={title}><Text as="h3" variant="heading">{title}</Text><Text tone="secondary" className="mt-3">{desc}</Text></Card>)}
        </div>
        <Text tone="secondary" className="mt-6 max-w-3xl">Three theme identities, one component implementation. Explore production patterns and the scope of the quality checks. The AI Lab exposes validated compositions and a recorded local agent-assisted workflow. Full accessibility conformance is not claimed.</Text><div className="mt-6 flex flex-wrap gap-4"><Link variant="secondary" href="/design-system/patterns">View patterns</Link><Link variant="secondary" href="/design-system/quality">Quality evidence</Link><Link variant="primary" href="/design-system/lab">Open AI Lab</Link><Link variant="secondary" href="/design-system/figma">Design-to-code</Link><Link variant="secondary" href="/case-studies/nextstage">Read NextStage case study</Link></div>
      </Container>
    </section>
  </>;
}
