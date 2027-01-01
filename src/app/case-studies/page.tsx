import type { Metadata } from "next";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { ContactPanel } from "@/components/ContactPanel";
import { Hero } from "@/components/Hero";
import { PersonalProjectCard } from "@/components/PersonalProjectCard";
import { Section } from "@/components/Section";
import { caseStudies, personalProjects } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies in frontend platform architecture, design systems adoption, AI-powered platform intelligence, strategic partnerships, and themeable component systems.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Hero
        eyebrow="Work"
        title="Company platforms and independent explorations"
        description="Professional platform work, followed by personal projects exploring new design-system and AI-native workflows."
        aside="Architecture is only the beginning. A platform creates value when teams can adopt it, understand it, and help it evolve."
      />
      <Section
        eyebrow="Company experience"
        title="Shared foundations, adoption, and platform intelligence"
        description="Each case study separates verified evidence from interpretation and keeps confidential company details out of the public narrative."
      >
        <div>
          {caseStudies.map((study, index) => (
            <CaseStudyPreview key={study.slug} study={study} index={index} />
          ))}
        </div>
      </Section>
      <Section eyebrow="Independent projects" title="Experiments in design-system workflows" description="Personal projects are presented separately from my company work and use their own prototypes and evidence.">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {personalProjects.map((study) => <PersonalProjectCard key={study.slug} study={study} />)}
        </div>
      </Section>
      <ContactPanel />
    </>
  );
}
