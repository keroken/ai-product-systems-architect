import { Container, Link } from "@/design-system/components";
import { profile } from "@/content/profile";

export function ContactPanel() {
  return (
    <section><Container className="py-16 sm:py-24">
      <div className="grid gap-10 rounded-2xl border border-border bg-surface px-6 py-10 text-foreground sm:px-10 sm:py-14 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Vancouver 2026-2027</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">Let&apos;s build the platform behind better product delivery.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
            I am exploring Staff and Principal opportunities in frontend platforms, design systems architecture, and AI-native developer experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`mailto:${profile.email}`} variant="primary" size="lg">Email Kenichi</Link>
          <Link href={profile.linkedIn} target="_blank" rel="noreferrer" variant="secondary" size="lg">LinkedIn</Link>
        </div>
      </div>
    </Container></section>
  );
}
