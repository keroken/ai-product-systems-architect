import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyTechnicalDepth, CaseStudyEvidenceScope, ProductivityComparison, PartnershipIllustration } from "@/components/CaseStudyDepth";
import { ConfidentialityNote } from "@/components/ConfidentialityNote";
import { ContactPanel } from "@/components/ContactPanel";
import { Section } from "@/components/Section";
import { caseStudies, getCaseStudy } from "@/content/case-studies";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return study ? { title: study.title, description: study.summary } : { title: "Case Study" };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <article>
        <header className="border-b border-black/10 dark:border-white/10">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
            <Link href="/case-studies" className="text-sm font-semibold text-muted underline decoration-accent/60 underline-offset-4 hover:text-foreground">
              &larr; All work
            </Link>
            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{study.context}</p>
            <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[1] tracking-[-0.04em] text-foreground sm:text-7xl">{study.title}</h1>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-muted">{study.summary}</p>
            <dl className="mt-12 grid gap-5 border-t border-black/10 pt-6 text-sm dark:border-white/10 sm:grid-cols-2">
              <div><dt className="text-muted">Organization</dt><dd className="mt-1 font-semibold text-foreground">{study.organization}</dd></div>
              <div><dt className="text-muted">Period</dt><dd className="mt-1 font-semibold text-foreground">{study.period}</dd></div>
            </dl>
          </div>
        </header>

        <Section eyebrow="My contribution" title="Ownership across system design and adoption">
          <p className="max-w-4xl text-xl leading-9 text-foreground">{study.contribution}</p>
        </Section>

        <Section eyebrow="The system problem" title="Why the work needed more than a component solution" className="border-y border-black/10 bg-surface dark:border-white/10">
          <p className="max-w-4xl text-lg leading-9 text-muted">{study.challenge}</p>
        </Section>

        <Section eyebrow="Operating model" title="Architecture, adoption, and evidence in one loop">
          <div className="grid gap-4 md:grid-cols-3">
            {study.approach.map((step) => (
              <div key={step.title} className="border-t border-black/10 pt-5 dark:border-white/10">
                <h3 className="text-2xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <CaseStudyTechnicalDepth slug={study.slug} />

        <Section eyebrow="Evidence" title="Reported outcomes and evidence" className="border-y border-black/10 bg-surface dark:border-white/10">
          <div className="grid gap-px overflow-hidden rounded-xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {study.evidence.map((item) => (
              <div key={item.label} className="bg-background p-6">
                <p className="text-3xl font-semibold tracking-[-0.03em] text-foreground">{item.value}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.label}</p>
              </div>
            ))}
          </div>
          {study.slug === "measuring-design-system-impact" && <ProductivityComparison />}
          <p className="mt-10 max-w-4xl text-lg leading-9 text-foreground">{study.outcome}</p>
        </Section>

        {study.slug === "ai-platform-observability" && <PartnershipIllustration />}
        <CaseStudyEvidenceScope slug={study.slug} />

        <Section eyebrow="Reflection" title="The transferable lesson">
          <p className="max-w-4xl text-xl leading-9 text-foreground">{study.reflection}</p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {study.tags.map((tag) => <li key={tag} className="rounded-full border border-black/10 px-4 py-2 text-xs text-muted dark:border-white/10">{tag}</li>)}
          </ul>
          <div className="mt-12 max-w-3xl"><ConfidentialityNote>{study.confidentiality}</ConfidentialityNote></div>
        </Section>
      </article>
      <ContactPanel />
    </>
  );
}
