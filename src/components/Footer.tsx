import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 text-sm sm:px-8 md:grid-cols-[1fr_auto] md:items-end lg:px-10">
        <div>
          <p className="font-semibold text-foreground">{profile.name}</p>
          <p className="mt-2 max-w-2xl leading-6 text-muted">
            Design systems, platform intelligence, and AI-native developer experience.
          </p>
        </div>
        <div className="flex flex-wrap gap-5 text-muted">
          <a className="hover:text-foreground" href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-foreground" href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
