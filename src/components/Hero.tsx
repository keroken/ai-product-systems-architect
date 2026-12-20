import { Link } from "@/design-system/components";
import { profile } from "@/content/profile";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  aside?: string;
};

export function Hero({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  aside = profile.roleLine,
}: HeroProps) {
  const action = (href: string, label: string, primary = false) => {
    return <Link href={href} variant={primary ? "primary" : "secondary"} size="lg"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}>{label}</Link>;
  };

  return (
    <section className="relative overflow-hidden border-b border-black/10 dark:border-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,color-mix(in_srgb,var(--accent)_14%,transparent),transparent_36%)]" />
      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.35fr_0.65fr] lg:px-10 lg:py-32">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{eyebrow}</p>
        <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl">{description}</p>
        {(primaryHref || secondaryHref) && (
          <div className="mt-10 flex flex-wrap gap-3">
            {primaryHref && primaryLabel && (
              action(primaryHref, primaryLabel, true)
            )}
            {secondaryHref && secondaryLabel && (
              action(secondaryHref, secondaryLabel)
            )}
          </div>
        )}
      </div>
      <div className="self-end border-l border-black/10 pl-6 dark:border-white/10 lg:pl-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Current focus</p>
        <p className="mt-5 text-xl font-medium leading-snug text-foreground sm:text-2xl">{aside}</p>
      </div>
      </div>
    </section>
  );
}
