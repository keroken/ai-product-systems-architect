import { Link } from "@/design-system/components";
import type { CaseStudy } from "@/content/case-studies";

function ProjectFlow({ forma }: { forma: boolean }) {
  const items = forma
    ? ["Product intent", "Versioned contract", "Screen preview"]
    : ["Design source", "Component contract", "Validated UI"];

  return (
    <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {items.map((item, index) => (
          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row" key={item}>
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-background p-3 sm:min-h-20 sm:flex-col sm:items-start sm:justify-between">
              <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
              <span className="wrap-anywhere text-xs font-semibold leading-5 text-foreground sm:text-sm">{item}</span>
            </div>
            {index < items.length - 1 && <span aria-hidden="true" className="rotate-90 self-center text-accent sm:rotate-0">→</span>}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] leading-5 text-muted sm:gap-3">
        <span>{forma ? "Requirements → agent-ready guidance" : "Tokens → shared implementation"}</span>
        <span className="shrink-0 rounded-full border border-border px-2 py-0.5">{forma ? "Figma review loop" : "Human review"}</span>
      </figcaption>
    </figure>
  );
}

export function PersonalProjectCard({ study, compact = false }: { study: CaseStudy; compact?: boolean }) {
  const forma = study.slug === "forma";
  return (
    <article className="flex h-full flex-col rounded-2xl border border-border bg-background p-5 sm:p-7">
      <ProjectFlow forma={forma} />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{forma ? "AI-native design system" : "Verifiable UI platform"}</p>
      <h3 className="mt-3 text-2xl font-semibold leading-tight text-foreground">{study.title}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-muted">{study.summary}</p>
      {!compact && <p className="mt-4 text-xs leading-6 text-muted">{forma ? "Prototype scope: deterministic templates and reviewed, mapped token sync." : "An independent platform project with documented engineering and evaluation evidence."}</p>}
      <Link href={`/case-studies/${study.slug}`} className="mt-6 inline-flex min-h-11 items-center self-start font-semibold text-foreground underline decoration-accent underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus">
        Explore project <span aria-hidden="true" className="ml-2">→</span>
      </Link>
    </article>
  );
}
