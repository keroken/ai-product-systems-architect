import { experience } from "@/content/experience";

export function ExperienceTimeline() {
  return (
    <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
      {experience.map((entry) => (
        <article key={`${entry.organization}-${entry.role}`} className="grid gap-4 py-8 md:grid-cols-[0.35fr_0.65fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{entry.period}</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">{entry.organization}</h3>
            <p className="mt-1 text-sm text-muted">{entry.role}</p>
          </div>
          <div>
            <p className="text-base leading-8 text-muted">{entry.summary}</p>
            {entry.emphasis && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {entry.emphasis.map((item) => (
                  <li key={item} className="rounded-full border border-black/10 px-3 py-1 text-xs text-foreground dark:border-white/10">{item}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
