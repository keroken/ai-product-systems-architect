import Link from "next/link";
import { Section } from "./Section";
import { caseStudyDepth } from "@/content/case-study-depth";

export function CaseStudyTechnicalDepth({ slug }: { slug: string }) {
  const detail = caseStudyDepth[slug];
  if (!detail) return null;

  return (
    <>
      <Section eyebrow="Technical model" title={detail.modelTitle} description={detail.modelNote}>
        <ol className="grid gap-4 lg:grid-cols-3">
          {detail.model.map((item, index) => (
            <li key={item.title} className="relative min-w-0 rounded-xl border border-black/10 bg-surface p-6 dark:border-white/10">
              <h3 className="text-xl font-semibold leading-tight text-foreground">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.detail}</p>
              {index < detail.model.length - 1 && <span aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-px w-4 bg-accent lg:block" />}
            </li>
          ))}
        </ol>
        {slug === "measuring-design-system-impact" && <ExperimentProtocol />}
      </Section>
      <Section eyebrow="Architecture rationale" title="Design choices and trade-offs" description={slug === "company-wide-ui-platform" ? "Two technical decisions I led. The trade-offs identify architectural implications rather than separately measured outcomes." : "The reasoning below explains the engineering implications of the documented approach, rather than reproducing internal decision records."} className="border-y border-black/10 bg-surface dark:border-white/10">
        <div className="grid gap-6 md:grid-cols-2">
          {detail.decisions.map((decision) => (
            <article key={decision.question} className="rounded-xl border border-black/10 bg-background p-6 dark:border-white/10">
              <h3 className="text-xl font-semibold leading-tight text-foreground">{decision.question}</h3>
              {decision.context && <p className="mt-4 text-sm leading-7 text-muted"><span className="font-semibold text-foreground">Context: </span>{decision.context}</p>}
              {decision.alternative && <p className="mt-3 text-sm leading-7 text-muted"><span className="font-semibold text-foreground">Alternative: </span>{decision.alternative}</p>}
              <p className="mt-4 text-sm leading-7 text-foreground">{decision.context && <span className="font-semibold">Decision I led: </span>}{decision.rationale}</p>
              <p className="mt-5 border-t border-black/10 pt-4 text-sm leading-7 text-muted dark:border-white/10"><span className="font-semibold text-foreground">Trade-off: </span>{decision.tradeoff}</p>
              {decision.outcome && <p className="mt-4 text-sm leading-7 text-foreground"><span className="font-semibold">Outcome: </span>{decision.outcome}</p>}
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

const timeComparisons = [
  { label: "Engineering implementation", reduction: 48.8, remaining: 51.2 },
  { label: "UI design", reduction: 61.4, remaining: 38.6 },
];

export function ProductivityComparison() {
  return (
    <figure className="mt-8 rounded-xl border border-black/10 bg-background p-5 sm:p-8 dark:border-white/10">
      <h3 className="text-xl font-semibold text-foreground">Relative time required</h3>
      <p className="mt-2 text-sm leading-6 text-muted">Each participant’s without-system time = 100. Bars show the mean participant-relative time for each group (n = 4). Lower is better.</p>
      <div className="mt-6 space-y-8">
        {timeComparisons.map((metric) => (
          <div key={metric.label}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-semibold text-foreground">{metric.label}</h4>
              <p className="font-semibold tabular-nums text-accent">{metric.reduction}% less time</p>
            </div>
            <div className="mt-3 grid gap-2">
              <div className="grid grid-cols-[5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs text-muted">
                <span>Baseline</span><div aria-hidden="true" className="h-3 rounded-sm bg-muted/35" /><span className="text-right tabular-nums">100</span>
              </div>
              <div className="grid grid-cols-[5rem_minmax(0,1fr)_3rem] items-center gap-2 text-xs text-foreground">
                <span>With system</span><div aria-hidden="true" className="h-3 rounded-sm bg-accent" style={{ width: `${metric.remaining}%` }} /><span className="text-right tabular-nums">{metric.remaining.toFixed(1)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 border-t border-black/10 pt-4 text-sm leading-6 text-muted dark:border-white/10">
        Calculated as 100 minus the mean of individual percentage time reductions, not from group-average raw times. These are normalized comparison outcomes, not absolute hours or a company-wide savings estimate.
      </figcaption>
    </figure>
  );
}

export function CaseStudyEvidenceScope({ slug }: { slug: string }) {
  const detail = caseStudyDepth[slug];
  if (!detail) return null;
  return (
    <Section eyebrow="Evidence scope" title="What the evidence supports">
      <ul className="max-w-4xl divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
        {detail.evidenceScope.map((item) => <li key={item} className="py-4 text-sm leading-7 text-muted">{item}</li>)}
      </ul>
      {detail.next && (
        <div className="mt-8 rounded-xl border border-black/10 bg-surface p-6 sm:p-8 dark:border-white/10">
          <h3 className="text-xl font-semibold text-foreground">{detail.next.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{detail.next.description}</p>
          {detail.next.href && <Link href={detail.next.href} className="mt-4 inline-flex min-h-11 items-center rounded-sm font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{detail.next.label} &rarr;</Link>}
        </div>
      )}
    </Section>
  );
}

export function PartnershipIllustration() {
  return (
    <Section eyebrow="Strategic partnerships · In development" title="Turning evidence into a conversation" description="Illustrative scenario with synthetic signals. This is a proposed decision workflow, not a reported Money Forward outcome.">
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { title: "Observe", detail: "A fictional product team has an older UI package and inconsistent token usage. Team-level collaboration records suggest an upcoming integration discussion." },
          { title: "Validate together", detail: "Review the signals with the product team. Confirm whether the package is actually used, whether the variation is intentional, and what constraints matter before proposing changes." },
          { title: "Agree on support", detail: "If the team confirms an actionable issue, agree on a targeted upgrade or token improvement, a responsible owner, and a follow-up quality check." },
        ].map((item) => (
          <article key={item.title} className="rounded-xl border border-black/10 bg-surface p-6 dark:border-white/10">
            <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted">{item.detail}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-4xl text-sm leading-7 text-muted">The proposed dashboard supports team-level partnership planning, not personal activity or performance scoring. Outcomes would be assessed only after a partnership action and follow-up measurement.</p>
    </Section>
  );
}

function ExperimentProtocol() {
  return (
    <div className="mt-8 space-y-6">
      <div className="rounded-xl border border-black/10 bg-background p-5 sm:p-8 dark:border-white/10">
        <h3 className="text-xl font-semibold text-foreground">Participant allocation</h3>
        <p className="mt-2 text-sm leading-6 text-muted">Same role-specific task in both conditions. Each sequence has two participants within each professional group.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {["Designers", "Frontend engineers"].map((group) => (
            <div key={group} className="rounded-lg border border-black/10 bg-surface p-4 dark:border-white/10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-semibold text-foreground">{group}</h4>
                <span className="text-xs font-medium text-muted">n = 4</span>
              </div>
              <div className="mt-4 space-y-3">
                {[["Without MFUI", "With MFUI"], ["With MFUI", "Without MFUI"]].map(([first, second]) => (
                  <div key={first} className="grid grid-cols-[3rem_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-xs">
                    <span className="text-muted">2 people</span>
                    <span className="rounded-md border border-black/10 bg-background px-2 py-3 text-center font-medium text-foreground dark:border-white/10">{first}</span>
                    <span aria-label="then" className="text-accent">&rarr;</span>
                    <span className="rounded-md border border-black/10 bg-background px-2 py-3 text-center font-medium text-foreground dark:border-white/10">{second}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-6 text-muted">Balanced condition order mitigates potential practice and order effects; it does not eliminate them.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-black/10 bg-surface p-5 dark:border-white/10">
          <h3 className="text-lg font-semibold text-foreground">Quality evaluation</h3>
          <p className="mt-3 text-sm leading-7 text-muted">Design and implementation tasks had their own evaluation criteria, each with a five-point rubric. AI and human evaluations of the submitted work were averaged.</p>
        </div>
        <div className="rounded-xl border border-black/10 bg-surface p-5 dark:border-white/10">
          <h3 className="text-lg font-semibold text-foreground">Aggregation</h3>
          <p className="mt-3 text-sm leading-7 text-muted">Compute the relative improvement for each participant and average those rates within each role. For time, the individual reduction is (time without MFUI minus time with MFUI) divided by time without MFUI.</p>
        </div>
      </div>
    </div>
  );
}
