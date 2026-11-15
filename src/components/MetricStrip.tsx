import { metrics } from "@/content/metrics";

export function MetricStrip() {
  return (
    <section aria-label="Selected platform impact" className="border-b border-black/10 dark:border-white/10">
      <div className="mx-auto grid max-w-7xl divide-y divide-black/10 px-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:px-10 dark:divide-white/10">
        {metrics.map((metric) => (
          <div key={metric.label} className="py-8 sm:px-6 first:pl-0 last:pr-0">
            <p className="text-4xl font-semibold tracking-[-0.04em] text-foreground">{metric.value}</p>
            <p className="mt-2 text-sm font-semibold text-foreground">{metric.label}</p>
            <p className="mt-1 text-xs leading-5 text-muted">{metric.context}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
