import type { Metadata } from "next";
import { Card, Container, Link, Status, Text } from "@/design-system/components";
import { validateComposition } from "@/design-system/agent/validator";
import spec from "@/design-system/contracts/composition.json";
import specimen from "../../../../public/nextstage/examples/figma-release-review.json";
import { CompositionPreview } from "../lab/renderer";

export const metadata: Metadata = {
  title: "NextStage Design-to-code",
  alternates: { canonical: "/design-system/figma" },
};

export default function FigmaInteropPage() {
  const result = validateComposition(specimen, spec);
  if (!result.ok) throw Error("Invalid recorded Figma specimen");

  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">Design-to-code</Text>
    <Text tone="secondary" className="mt-4 max-w-3xl">
      NextStage exports the repository’s palette, scales and semantic roles into an original Figma design file.
      A release review specimen was retrieved from Figma and adapted into a validated composition using the shared React components.
    </Text>
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
      <Card>
        <Text as="h2" variant="heading">Repository contract</Text>
        <div className="mt-4 flex flex-wrap gap-3">
          <Status variant="positive">168 variables verified</Status>
          <Status variant="positive">108 semantic aliases</Status>
        </div>
        <Text tone="secondary" className="mt-4">
          Six theme and appearance collections reference one palette. Shared scales retain their canonical CSS values and typed Figma representations.
        </Text>
        <Text tone="secondary" className="mt-4">
          The recorded specimen uses Card, Status, Text and Button. Code Connect requires a supported Figma plan.
          This demonstration uses the verified node-to-registry mapping and the shared composition validator.
        </Text>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href="/nextstage/manifest.json" download>Download design context</Link>
          <Link href="/nextstage/examples/figma-release-review.json" download>Download composition</Link>
        </div>
      </Card>
      <div className="ns-preview !p-4 sm:!p-6 min-w-0">
        <Text as="h2" variant="heading">Rendered specimen</Text>
        <Text tone="secondary" className="mt-2 mb-5">Change the site appearance to explore the same structure across all six combinations.</Text>
        <div className="mt-5"><Status variant="positive">Accepted · {result.nodeCount} nodes</Status></div>
        <div className="mt-5 w-full max-w-[320px]">
          <CompositionPreview document={result.document}/>
        </div>
      </div>
    </div>
    <Text tone="secondary" className="mt-8 max-w-3xl">
      The content is fictional and the review action is local to the preview. Figma changes are reviewed against the repository contract before any synchronization.
    </Text>
    <div className="mt-5"><Link variant="secondary" href="/design-system/lab">Explore the AI Lab</Link></div>
  </Container>;
}
