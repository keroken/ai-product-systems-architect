import type { Metadata } from "next";
import { Container, Text, Link } from "@/design-system/components";
import { MetricStrip } from "@/components/MetricStrip";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { WorkflowDemo } from "@/components/WorkflowDemo";
import { UIHealthDemo } from "@/components/UIHealthDemo";
import { caseStudies } from "@/content/case-studies";
export const metadata:Metadata={title:"NextStage Patterns",alternates:{canonical:"/design-system/patterns"}};
export default function Patterns(){
  return <Container className="py-12 sm:py-16">
    <Text as="h1" variant="display">Patterns</Text>
    <Text tone="secondary" className="mt-4 max-w-2xl">Production compositions imported directly from the portfolio. Change Appearance in the header to inspect the same implementations across themes and modes.</Text>
    <div className="mt-10 grid gap-14">
      <section><Text as="h2" variant="heading">Evidence summary</Text><Text tone="secondary" className="mt-2 mb-4">Metrics retain their labels and measurement context. <Link href="/">Used on the home page</Link>.</Text><div className="ns-preview !p-0"><MetricStrip/></div></section>
      <section><Text as="h2" variant="heading">Case study preview</Text><Text tone="secondary" className="mt-2 mb-4">Reusable editorial composition with contextual evidence and a clear navigation action.</Text><div className="ns-preview"><CaseStudyPreview study={caseStudies[0]} index={0}/></div></section>
      <section><Text as="h2" variant="heading">Input and structured output</Text><Text tone="secondary" className="mt-2 mb-4">Local deterministic workflow, using shared text input and card surfaces.</Text><WorkflowDemo/></section>
      <section><Text as="h2" variant="heading">UI health review</Text><Text tone="secondary" className="mt-2 mb-4">Fictional product evidence, explicit statuses and a human review gate. <Link href="/workflow#ui-health">Used in AI-native practice</Link>.</Text><UIHealthDemo/></section>
    </div>
  </Container>;
}
