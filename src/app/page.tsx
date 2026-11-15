import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { ContactPanel } from "@/components/ContactPanel";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { MetricStrip } from "@/components/MetricStrip";
import { RoleFitGrid } from "@/components/RoleFitGrid";
import { Section } from "@/components/Section";
import { SystemDiagram } from "@/components/SystemDiagram";
import { caseStudies } from "@/content/case-studies";
import { profile } from "@/content/profile";

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="Frontend platform and design systems"
        title={profile.headline}
        description={profile.introduction}
        primaryHref="/case-studies"
        primaryLabel="View selected work"
        secondaryHref={profile.linkedIn}
        secondaryLabel="Connect on LinkedIn"
      />
      <MetricStrip />
      <Section
        eyebrow="Role fit"
        title="Platform leadership across architecture, adoption, and AI-native workflows"
        description="I work where shared frontend infrastructure meets organizational change: defining durable technical contracts, helping autonomous teams adopt them, and building feedback loops that keep the platform useful."
      >
        <RoleFitGrid />
      </Section>
      <Section
        eyebrow="Selected work"
        title="Systems that create leverage beyond one product team"
        description="These narratives use approved aggregate evidence and conceptual models. Confidential repositories, product details, and implementation artifacts are intentionally excluded."
      >
        <div>
          {caseStudies.map((study, index) => (
            <CaseStudyPreview key={study.slug} study={study} index={index} />
          ))}
        </div>
      </Section>
      <Section
        eyebrow="AI-native practice"
        title="A delivery loop grounded in trusted platform contracts"
        description="AI is most useful when it operates inside a system that makes context, quality, ownership, and real-world adoption visible."
      >
        <SystemDiagram />
      </Section>
      <Section
        eyebrow="Experience"
        title="From product implementation to company-wide platform strategy"
        description="My background spans frontend engineering, UI/UX design, full-stack development, organizational leadership, and education - disciplines that help me connect technical decisions with organizational reality."
      >
        <ExperienceTimeline />
      </Section>
      <ContactPanel />
    </>
  );
}
