import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Forma · AI-native design system generator",
  description: "An independent proof of concept that generates versioned design system contracts and checks design-to-code drift.",
};

export default function FormaCaseStudy() {
  const demo = "https://forma.kenichishinagawa.com/";

  return (
    <>
      <Hero
        eyebrow="Independent project · Proof of concept"
        title="Forma"
        description="An AI-native design system generator. Turn product requirements into a versioned design system that agents can use to build consistent, accessible interfaces."
        aside="Design systems architecture, developer experience, and Figma interoperability."
        primaryHref={demo}
        primaryLabel="Open Forma demo"
        secondaryHref="/workflow"
        secondaryLabel="Back to AI-Native Practice"
      />
      <Section
        eyebrow="Architecture"
        title="From product decisions to a versioned contract"
        description="Forma separates the generator from the headless component library. Each generated system defines its tokens, icons, and interaction rules, and shares React Aria primitives for keyboard and focus behavior."
      >
        <p className="max-w-2xl leading-7 text-muted">
          Cedar applies collection filters immediately. Ember waits for an explicit Apply action.
          Agents can read those rules in the generated contract, and developers can export an installable React package.
          Cedar’s exported package was installed and exercised in a standalone React app.
        </p>
      </Section>
      <Section
        eyebrow="Design to code"
        title="Review changes before syncing"
        description="I tested both directions in an independent Cedar Figma copy. A push reused the mapped variable IDs and component bindings. A pull applied a Figma color change to the linked draft while the source library and repository releases stayed unchanged."
      >
        <p className="max-w-2xl leading-7 text-muted">
          Comparing the Figma and React Select screenshots surfaced differences in width, type, and border color.
          Measuring the affected properties made it possible to reconcile each difference and rerun the overlay.
        </p>
      </Section>
      <Section
        eyebrow="Demo scope"
        title="Try the contract in a working interface"
      >
        <p className="max-w-2xl leading-7 text-muted">
          The demo lets you generate a system, preview a screen, and export a package.
          Screen previews use deterministic templates, and the Figma walkthrough presents the completed sandbox workflow.
        </p>
      </Section>
    </>
  );
}
