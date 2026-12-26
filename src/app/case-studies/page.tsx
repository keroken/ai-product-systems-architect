import type { Metadata } from "next";
import { Card, Link, Text } from "@/design-system/components";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { ContactPanel } from "@/components/ContactPanel";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { caseStudies, nextStageCaseStudy } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Case studies in frontend platform architecture, design systems adoption, AI-powered platform intelligence, strategic partnerships, and themeable component systems.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Hero
        eyebrow="Selected work"
        title="Platform work measured by adoption, quality, and team leverage"
        description="Explore the architectural decisions, measured outcomes, and evidence behind shared UI infrastructure, developer experience, and AI-native platform intelligence."
        aside="Architecture is only the beginning. A platform creates value when teams can adopt it, understand it, and help it evolve."
      />
      <Section
        eyebrow="Case studies"
        title="From shared UI foundations to platform intelligence"
        description="Each case study separates verified evidence from interpretation and keeps confidential company details out of the public narrative."
      >
        <div>
          {caseStudies.map((study, index) => (
            <CaseStudyPreview key={study.slug} study={study} index={index} />
          ))}
        </div>
      </Section>
      <Section eyebrow="Personal project" title="NextStage" description="An original design-system and AI-native developer experience project.">
        <Card>
          <Text as="h3" variant="heading">{nextStageCaseStudy.title}</Text>
          <Text tone="secondary" className="mt-4 max-w-3xl">{nextStageCaseStudy.summary}</Text>
          <div className="mt-6"><Link href="/case-studies/nextstage" variant="primary">Read NextStage case study</Link></div>
        </Card>
      </Section>
      <ContactPanel />
    </>
  );
}
