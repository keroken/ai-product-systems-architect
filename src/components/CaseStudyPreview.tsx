import Link from "next/link";
import type { CaseStudy } from "@/content/case-studies";

export function CaseStudyPreview({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <article className="group grid gap-6 border-t border-black/10 py-9 dark:border-white/10 md:grid-cols-[0.25fr_0.9fr_1.1fr_auto] md:items-start">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">0{index + 1}</p>
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-muted">{study.context}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight text-foreground sm:text-3xl">{study.title}</h3>
      </div>
      <div>
        <p className="text-sm leading-7 text-muted">{study.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {study.evidence.slice(0, 2).map((item) => (
            <span key={item.label} className="rounded-full border border-black/10 px-3 py-1 text-xs text-foreground dark:border-white/10">
              {item.value} {item.label}
            </span>
          ))}
        </div>
      </div>
      <Link
        href={`/case-studies/${study.slug}`}
        className="inline-flex min-h-11 items-center text-sm font-semibold text-foreground underline decoration-accent/60 underline-offset-4 transition group-hover:decoration-accent focus:outline-none focus:ring-2 focus:ring-accent"
      >
        Read case study <span aria-hidden="true" className="ml-2">&rarr;</span>
      </Link>
    </article>
  );
}
