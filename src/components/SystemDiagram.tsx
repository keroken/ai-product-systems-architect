import { workflowSteps } from "@/lib/content";

export function SystemDiagram() {
  return (
    <div className="grid gap-3 lg:grid-cols-4">
      {workflowSteps.map((step, index) => (
        <div key={step.title} className="relative rounded-xl border border-black/10 bg-surface p-6 dark:border-white/10">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-accent">{step.number}</span>
            <span className="text-xs uppercase tracking-[0.16em] text-muted">{step.signal}</span>
          </div>
          <h3 className="mt-8 text-xl font-semibold leading-snug text-foreground">{step.title}</h3>
          <p className="mt-4 text-sm leading-7 text-muted">{step.description}</p>
          {index < workflowSteps.length - 1 && (
            <span aria-hidden="true" className="absolute -right-3 top-1/2 z-10 hidden h-px w-3 bg-accent lg:block" />
          )}
        </div>
      ))}
    </div>
  );
}
