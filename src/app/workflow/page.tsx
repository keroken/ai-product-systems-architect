import type { Metadata } from "next";
import { UIHealthDemo } from "@/components/UIHealthDemo";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SystemDiagram } from "@/components/SystemDiagram";
import { WorkflowDemo } from "@/components/WorkflowDemo";
import { Link } from "@/design-system/components";
import { principles } from "@/content/profile";

export const metadata: Metadata = {
  title: "AI-Native Practice",
  description:
    "A practical operating model for connecting design system foundations, bounded AI assistance, human decision gates, and platform observability.",
};

export default function WorkflowPage() {
  return (
    <>
      <Hero
        eyebrow="AI-native practice"
        title="From trusted design systems to intelligent UI health management"
        description="AI-assisted development becomes durable when teams connect trusted platform contracts, real usage and quality evidence, and human-owned improvement decisions."
        aside="The goal is not autonomous output. It is a faster, more observable system for responsible product delivery."
      />
      <Section
        eyebrow="Operating model"
        title="Four connected capabilities"
        description="Each layer strengthens the next: the platform gives AI context, people preserve judgment, and observability turns delivery back into learning."
      >
        <SystemDiagram />
      </Section>
      <Section
        eyebrow="Working principles"
        title="Platform thinking for the AI era"
        className="border-y border-border bg-surface"
      >
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {principles.map((principle) => (
            <article key={principle.number} className="border-t border-border pt-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-accent">{principle.number}</p>
              <h2 className="mt-5 text-2xl font-semibold text-foreground">{principle.title}</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">{principle.description}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Independent project"
        title="Forma · AI-native design system generator"
        description="A personal proof of concept for versioned design system contracts, installable React packages, and reviewable Figma sync."
      >
        <Link href="/projects/forma" variant="secondary">Read the Forma case study</Link>
      </Section>
      <div id="ui-health" className="scroll-mt-24">
        <Section
          eyebrow="Interactive concept · Synthetic data"
          title="Assess UI health beyond design system adoption"
          description="Explore a proposed agentic workflow using fictional product-level evidence. This deterministic demonstration is not connected to company data or an AI model, and does not represent a deployed system."
        >
          <UIHealthDemo />
        </Section>
      </div>
      <Section
        eyebrow="Concept artifact"
        title="From product idea to a reviewable delivery scaffold"
        description="This local deterministic demo illustrates how product intent can be translated into platform-aware implementation guidance. It does not call an external model or represent production company tooling."
      >
        <WorkflowDemo />
      </Section>
    </>
  );
}
