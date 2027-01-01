import { Link } from "@/design-system/components";
import { CaseStudyPreview } from "@/components/CaseStudyPreview";
import { ContactPanel } from "@/components/ContactPanel";
import { Hero } from "@/components/Hero";
import { MetricStrip } from "@/components/MetricStrip";
import { PersonalProjectCard } from "@/components/PersonalProjectCard";
import { Section } from "@/components/Section";
import { caseStudies, personalProjects } from "@/content/case-studies";
import { profile } from "@/content/profile";

const selectedStudySlugs = [
  "company-wide-ui-platform",
  "ai-platform-observability",
  "themeable-component-architecture",
];

const selectedStudies = selectedStudySlugs
  .map((slug) => caseStudies.find((study) => study.slug === slug))
  .filter((study) => study !== undefined);

const initiativeStages = [
  { number: "01", title: "Analyze", description: "Make platform integration and UI usage visible across repositories." },
  { number: "02", title: "Evaluate health", description: "Develop a framework for assessing UI quality across products." },
  { number: "03", title: "Improve proactively", description: "Explore agent-assisted recommendations with teams in the loop." },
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
        eyebrow="Current initiative"
        title="Extending platform intelligence to cross-product UI health"
        description="Building from repository and design-system usage analysis toward a UI health evaluation framework and agent-assisted, proactive improvement across product teams. The analysis workflow is established; the health framework and improvement model are in development."
        className="border-b border-border bg-surface"
      >
        <div className="grid overflow-hidden rounded-2xl border border-border bg-background md:grid-cols-3 md:divide-x md:divide-border">
          {initiativeStages.map((stage) => (
            <article key={stage.number} className="border-b border-border p-6 last:border-b-0 md:border-b-0 lg:p-8">
              <p className="font-mono text-xs text-accent">{stage.number}</p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">{stage.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{stage.description}</p>
            </article>
          ))}
        </div>
        <Link href="/workflow#ui-health" className="mt-7 inline-flex min-h-11 items-center rounded-sm font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface">
          Explore the initiative &rarr;
        </Link>
      </Section>
      <Section
        eyebrow="Selected work"
        title="Shared platforms, adoption, and measurable outcomes"
        description="A focused selection of company work, from a shared UI foundation to platform intelligence and reusable component architecture."
      >
        <div>
          {selectedStudies.map((study, index) => (
            <CaseStudyPreview key={study.slug} study={study} index={index} />
          ))}
        </div>
        <Link href="/case-studies" className="mt-8 inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
          View all case studies &rarr;
        </Link>
      </Section>
      <Section
        eyebrow="Independent projects"
        title="Exploring what design systems can become"
        description="Two personal projects exploring AI-native design system workflows, verifiable UI contracts, and the relationship between design tools and code."
        className="border-y border-border bg-surface"
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {personalProjects.map((study) => <PersonalProjectCard key={study.slug} study={study} compact />)}
        </div>
        <Link href="/case-studies" className="mt-8 inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
          View all work &rarr;
        </Link>
      </Section>
      <ContactPanel />
    </>
  );
}
