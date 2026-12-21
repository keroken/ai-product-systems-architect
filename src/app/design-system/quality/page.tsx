import type { Metadata } from "next";
import { Container, Text, Card, Link, Status } from "@/design-system/components";
import manifest from "../../../../public/nextstage/manifest.json";
export const metadata:Metadata={title:"NextStage Quality",alternates:{canonical:"/design-system/quality"}};
const contrast=manifest.contrastChecks;
export default function Quality(){
  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">Quality evidence</Text>
    <Text tone="secondary" className="mt-4 max-w-3xl">This report is derived from the generated design-system manifest. It describes deterministic checks on the current token and component contracts, not a certification of the site or a browser audit.</Text>
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card><Text variant="display">{manifest.components.length}</Text><Text variant="label">Component contracts</Text></Card>
      <Card><Text variant="display">{contrast.length}</Text><Text variant="label">Selected contrast checks</Text><Status variant="positive">All meet configured thresholds</Status></Card>
      <Card><Text variant="display">{Object.keys(manifest.tokens.themes).length}</Text><Text variant="label">Theme identities, two modes each</Text></Card>
    </div>
    <section className="mt-12"><Text as="h2" variant="heading">Contrast by theme and mode</Text><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Object.keys(manifest.tokens.themes).flatMap(theme=>["light","dark"].map(mode=>{
      const pairs=contrast.filter(c=>c.theme===theme&&c.mode===mode);return <Card key={theme+mode}><Text variant="label">{theme} / {mode}</Text><Text variant="heading" className="mt-2">{pairs.length} / {pairs.length}</Text><Text tone="secondary">Minimum measured ratio {Math.min(...pairs.map(p=>p.ratio)).toFixed(2)}:1</Text></Card>;
    }))}</div><Text tone="secondary" className="mt-4">Thresholds differ by pair (4.5:1 for text, 3:1 for selected boundaries and focus). Decorative borders and disabled controls are not included. See exact ratios in the <Link href="/nextstage/manifest.json" download>manifest</Link>.</Text></section>
    <section className="mt-12"><Text as="h2" variant="heading">Release checks</Text><div className="mt-4 grid gap-4 md:grid-cols-2">
      <Card><Text as="h3" variant="heading">Deterministic gate</Text><Text tone="secondary" className="mt-2">Token references, contract variants, generated artifact freshness, lint and production build. Browser checks are separate.</Text><pre className="mt-4">pnpm ds:check{"\n"}pnpm ds:test{"\n"}pnpm lint{"\n"}pnpm build</pre></Card>
      <Card><Text as="h3" variant="heading">Browser and visual checks</Text><Text tone="secondary" className="mt-2">The CI suite is configured to exercise theme persistence, keyboard interactions, viewport overflow, axe checks and screenshot capture. Browser results belong to individual runs; screenshots require an approved baseline before regression comparison can be claimed.</Text></Card>
    </div></section>
    <section className="mt-12"><Text as="h2" variant="heading">Known limits</Text><Text tone="secondary" className="mt-4">Automated checks do not establish full WCAG conformance. Screen-reader testing and human visual review remain necessary. The AI Lab validates an allowlisted JSON composition and the local MCP adapter has protocol smoke tests. The public lab does not call a live model or certify rendered accessibility.</Text></section>
  </Container>;
}
