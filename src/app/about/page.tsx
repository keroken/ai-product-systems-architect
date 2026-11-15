import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { broaderLeadership, education } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kenichi Shinagawa is a bilingual frontend platform engineer and design systems leader open to relocation to Vancouver, BC.",
};

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="A multidisciplinary path to platform leadership"
        description={profile.summary}
        primaryHref={`mailto:${profile.email}`}
        primaryLabel="Email Kenichi"
        secondaryHref={profile.linkedIn}
        secondaryLabel="View LinkedIn"
        aside={`${profile.location} · ${profile.relocation} · Bilingual in ${profile.languages}`}
      />
      <Section
        eyebrow="Career arc"
        title="Connecting implementation detail with organizational reality"
        description="Architecture, design, software, education, and organizational leadership have each shaped how I work: listen across disciplines, make complexity legible, and build systems people can use together."
      >
        <ExperienceTimeline />
      </Section>
      <Section
        eyebrow="Broader leadership"
        title="Experience across cultures, institutions, and disciplines"
        className="border-y border-black/10 bg-surface dark:border-white/10"
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {broaderLeadership.map((item, index) => (
            <li key={item} className="border-t border-black/10 pt-5 text-sm leading-7 text-muted dark:border-white/10">
              <span className="mb-4 block text-xs font-semibold tracking-[0.22em] text-accent">0{index + 1}</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section eyebrow="Education" title="Design, architecture, software, and the humanities">
        <ul className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
          {education.map((item) => <li key={item} className="py-5 text-base text-foreground">{item}</li>)}
        </ul>
      </Section>
      <ContactPanel />
    </>
  );
}
