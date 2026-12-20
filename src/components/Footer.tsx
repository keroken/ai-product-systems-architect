import { Link, Container } from "@/design-system/components";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="grid gap-8 py-10 text-sm md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-semibold text-foreground">{profile.name}</p>
          <p className="mt-2 max-w-2xl leading-6 text-muted">
            Design systems, platform intelligence, and AI-native developer experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-muted">
          <Link href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn</Link>
          <Link href={`mailto:${profile.email}`}>Email</Link>
        </div>
      </Container>
    </footer>
  );
}
