import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { thoughts } from "@/content/thinking";

export const metadata: Metadata = {
  title: "Thinking",
  description: "Notes on design systems, platform adoption, AI-native developer experience, and human judgment.",
};

export default function ThinkingPage() {
  return (
    <>
      <Hero
        eyebrow="Thinking"
        title="Notes on the systems behind better product delivery"
        description="Short essays on design systems as infrastructure, adoption as platform product work, and the role of judgment in AI-assisted development."
        aside="Written to make platform decisions discussable across design, engineering, and product leadership."
      />
      <Section eyebrow="Current notes" title="Design systems, adoption, and AI-native delivery">
        <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
          {thoughts.map((thought, index) => (
            <article id={thought.slug} key={thought.slug} className="grid gap-8 py-12 md:grid-cols-[0.35fr_0.65fr]">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] text-accent">0{index + 1}</p>
                <h2 className="mt-5 text-3xl font-semibold leading-tight text-foreground">{thought.title}</h2>
                <p className="mt-5 text-sm leading-7 text-muted">{thought.summary}</p>
              </div>
              <div className="space-y-6 text-base leading-8 text-muted">
                {thought.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <ContactPanel />
    </>
  );
}
