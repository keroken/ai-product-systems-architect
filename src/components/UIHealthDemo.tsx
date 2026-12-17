"use client";

import { useState } from "react";

type Finding = {
  dimension: string;
  status: "Review needed" | "No issue detected" | "Insufficient evidence";
  evidence: string;
  recommendation: string;
};

const statusStyles: Record<Finding["status"], string> = {
  "Review needed": "border-accent/35 bg-accent/10 text-accent",
  "No issue detected": "border-foreground/15 bg-foreground/5 text-foreground",
  "Insufficient evidence": "border-muted/30 bg-muted/10 text-muted",
};

const products: { name: string; adoption: string; findings: Finding[] }[] = [
  {
    name: "Billing workspace",
    adoption: "Shared design system adopted",
    findings: [
      { dimension: "Accessibility", status: "Review needed", evidence: "A keyboard audit found a focus trap in a confirmation dialog.", recommendation: "Partner with the team to reproduce the issue and validate a focus-management fix." },
      { dimension: "Token consistency", status: "No issue detected", evidence: "The sample scan found semantic color tokens in the inspected views.", recommendation: "Retain the current approach and expand inspection coverage." },
      { dimension: "Lifecycle risk", status: "Review needed", evidence: "A dependency snapshot flagged an older component version.", recommendation: "Assess migration impact with the team before agreeing on an upgrade." },
    ],
  },
  {
    name: "Reporting workspace",
    adoption: "Independent UI system",
    findings: [
      { dimension: "Accessibility", status: "No issue detected", evidence: "The sampled keyboard paths passed the fictional audit.", recommendation: "Continue manual and automated checks in additional workflows." },
      { dimension: "Token consistency", status: "Insufficient evidence", evidence: "No token inventory is available for the independent UI system.", recommendation: "Ask the team about its styling architecture; do not assume non-compliance." },
      { dimension: "Lifecycle risk", status: "No issue detected", evidence: "The sample dependency inventory reports maintained UI packages.", recommendation: "Keep the inventory current; shared design system adoption is not a prerequisite." },
    ],
  },
  {
    name: "Operations workspace",
    adoption: "Partial shared design system adoption",
    findings: [
      { dimension: "Accessibility", status: "Insufficient evidence", evidence: "The sample contains no recent accessibility review.", recommendation: "Agree on an audit scope with the product team before making a quality claim." },
      { dimension: "Token consistency", status: "Review needed", evidence: "Sampled screens mix semantic tokens with unmatched hard-coded colors.", recommendation: "Discuss whether inconsistencies are intentional and propose a targeted change." },
      { dimension: "Lifecycle risk", status: "Insufficient evidence", evidence: "A current dependency inventory is not available.", recommendation: "Request a current package inventory and reassess upgrade risks." },
    ],
  },
];

export function UIHealthDemo() {
  const [index, setIndex] = useState(0);
  const [reviewed, setReviewed] = useState(false);
  const product = products[index];
  const needsReview = product.findings.filter((finding) => finding.status !== "No issue detected").length;

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-surface shadow-[0_24px_80px_-48px_color-mix(in_srgb,var(--foreground)_45%,transparent)] dark:border-white/10">
      <div className="border-b border-black/10 bg-background/60 px-5 py-4 dark:border-white/10 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Concept dashboard</p>
        <p className="mt-1 text-sm leading-6 text-muted">Fictional evidence only · No external model · No automated changes</p>
      </div>
      <div className="p-5 sm:p-8">
      <div className="flex flex-col gap-6 border-b border-black/10 pb-6 dark:border-white/10 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-sm">
          <label htmlFor="health-product" className="text-sm font-semibold text-foreground">Select a fictional product</label>
          <select id="health-product" value={index} onChange={(event) => { setIndex(Number(event.target.value)); setReviewed(false); }} aria-describedby="health-product-description" className="mt-2 block min-h-12 w-full rounded-lg border border-foreground/20 bg-background px-3 pr-8 text-foreground outline-none transition hover:border-foreground/40 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
            {products.map((entry, i) => <option key={entry.name} value={i}>{entry.name}</option>)}
          </select>
          <p id="health-product-description" className="mt-3 text-sm text-muted">{product.adoption}</p>
        </div>
        <div role="status" aria-live="polite" aria-atomic="true" className="max-w-xs text-sm leading-6 text-muted sm:text-right">
          <span className="block text-3xl font-semibold text-foreground">{needsReview} / {product.findings.length}</span>
          Dimensions needing review or more evidence
        </div>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {product.findings.map((finding) => (
          <article key={`${product.name}-${finding.dimension}`} className="flex min-w-0 flex-col rounded-xl border border-black/10 bg-background p-5 dark:border-white/10">
            <p className={`w-fit rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[finding.status]}`}>{finding.status}</p>
            <h3 className="mt-4 text-xl font-semibold text-foreground">{finding.dimension}</h3>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Illustrative evidence</p>
            <p className="mt-2 text-sm leading-6 text-foreground">{finding.evidence}</p>
            <p className="mt-5 border-t border-black/10 pt-4 text-xs font-semibold uppercase tracking-wide text-muted dark:border-white/10">Proposed next step</p>
            <p className="mt-2 text-sm leading-6 text-muted">{finding.recommendation}</p>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-5 rounded-xl border border-black/10 bg-background/60 p-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="font-semibold text-foreground">Human review gate</p>
          <p role="status" aria-live="polite" aria-atomic="true" className="mt-1 text-sm leading-6 text-muted">{reviewed ? "Recommendations marked as reviewed in this demo. No real action was taken." : "Review the evidence with product teams. Findings are not personal performance scores, and no changes are made automatically."}</p>
        </div>
        <button type="button" aria-pressed={reviewed} onClick={() => setReviewed(!reviewed)} className="min-h-11 shrink-0 rounded-full border border-foreground/30 px-5 text-sm font-semibold text-foreground transition hover:border-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background">{reviewed ? "Reset review" : "Mark as reviewed"}</button>
      </div>
      </div>
    </div>
  );
}
