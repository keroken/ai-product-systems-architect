import { Link } from "@/design-system/components";
import { Link as ActionLink, Status } from "@/design-system/components";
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

const platformDirection = [
  { number: "01", title: "Observe the platform", status: "Established practice", text: "Integration and usage analysis make the shared platform visible across repositories and inform lifecycle decisions." },
  { number: "02", title: "Build strategic partnerships", status: "In development", text: "Bring technical evidence and team-level collaboration signals together to identify where product teams need support." },
  { number: "03", title: "Improve UI health", status: "In design", text: "Design agentic workflows for assessing quality and proposing improvements across products, independent of design system adoption." },
] as const;

export default function Home() {
  return (
    <>
      <Hero
        eyebrow="Design systems · AI-native developer platforms"
        title={profile.headline}
        description={profile.introduction}
        primaryHref="/case-studies"
        primaryLabel="View selected work"
        secondaryHref={profile.linkedIn}
        secondaryLabel="Connect on LinkedIn"
      />
      <MetricStrip />
      <Section
        eyebrow="Current direction"
        title="From platform adoption to cross-product UI health"
        description="A design system is a foundation, not the end goal. I am extending platform intelligence from integration and token usage toward evidence-based partnerships with product teams and continuous UI health improvement."
        className="border-b border-border bg-surface"
      >
        <div className="grid overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-3 md:divide-x md:divide-border">
          {platformDirection.map((item) => (
            <article key={item.title} className="border-b border-border p-6 last:border-b-0 md:border-b-0 lg:p-8">
              <div className="flex items-center justify-between gap-4">
                <Status variant={item.status === "Established practice" ? "positive" : "neutral"}>{item.status}</Status>
                <span aria-hidden="true" className="font-mono text-xs text-muted">{item.number}</span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <Link href="/workflow#ui-health" className="mt-8 inline-flex min-h-11 items-center rounded-sm font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface">Explore the UI health concept &rarr;</Link>
      </Section>
      <Section
        eyebrow="Role fit"
        title="Platform leadership across architecture, quality, and organizational enablement"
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
      <Section eyebrow="NextStage" title="The design system behind this portfolio" description="Explore the shared components, Vancouver tokens and machine-readable contracts used to build this site.">
        <div className="flex flex-wrap gap-3">
          <ActionLink href="/design-system" variant="primary">Explore NextStage</ActionLink>
          <ActionLink href="/case-studies/nextstage" variant="secondary">Read NextStage case study</ActionLink>
        </div>
      </Section>
      <Section
        eyebrow="AI-native practice"
        title="A continuous loop grounded in trusted platform contracts"
        description="AI is most useful when it connects reliable evidence with actionable recommendations, platform contracts, and human judgment."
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
