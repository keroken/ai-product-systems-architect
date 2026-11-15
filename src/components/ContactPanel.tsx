import { profile } from "@/content/profile";

export function ContactPanel() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="grid gap-10 rounded-2xl bg-foreground px-6 py-10 text-background sm:px-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-background/65">Vancouver 2026-2027</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">Let&apos;s build the platform behind better product delivery.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-background/70">
            I am exploring Staff and Principal opportunities in frontend platforms, design systems architecture, and AI-native developer experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="inline-flex min-h-12 items-center rounded-full bg-background px-6 text-sm font-semibold text-foreground">Email Kenichi</a>
          <a href={profile.linkedIn} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-background/30 px-6 text-sm font-semibold text-background">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
