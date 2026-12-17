export type Evidence = {
  value: string;
  label: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  context: string;
  organization: string;
  period: string;
  summary: string;
  contribution: string;
  challenge: string;
  approach: { title: string; description: string }[];
  evidence: Evidence[];
  outcome: string;
  reflection: string;
  tags: string[];
  confidentiality: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "company-wide-ui-platform",
    title: "Scaling a Company-Wide UI Platform",
    context: "Platform architecture and organizational adoption",
    organization: "Money Forward, Inc.",
    period: "2024 - Present",
    summary:
      "Defining the technical and adoption strategy for a shared UI platform across a complex SaaS environment while respecting the autonomy of individual product teams.",
    contribution:
      "I define the platform vision, technical architecture, and adoption strategy, then build alignment across engineering, design, product management, and teams in Japan, Vietnam, and India.",
    challenge:
      "A shared platform in a multi-product organization must create meaningful consistency without assuming that every team has the same constraints. The work requires architecture, evidence, migration support, and trusted relationships - not only a component library.",
    approach: [
      {
        title: "Create a trusted foundation",
        description:
          "Establish scalable React and TypeScript architecture, component-driven development practices, and shared quality expectations.",
      },
      {
        title: "Design for adoption",
        description:
          "Connect platform decisions to product-team needs, make integration value visible, and support adoption across organizational boundaries.",
      },
      {
        title: "Measure the system",
        description:
          "Use comparative evaluation and repository-level evidence to understand productivity, quality, usage, and upgrade impact.",
      },
    ],
    evidence: [
      { value: "47", label: "repositories adopting the shared platform" },
      { value: "48.8%", label: "less measured UI implementation time" },
      { value: "61.4%", label: "less measured UI design time" },
      { value: "14.9% / 30.9%", label: "higher measured engineering / design quality scores" },
    ],
    outcome:
      "The shared platform became an organizational capability rather than a central team's isolated asset, with measurable improvements in delivery speed and UI quality in equivalent-screen comparisons.",
    reflection:
      "The most transferable lesson is that platform leverage comes from the combination of durable technical contracts and an adoption model that treats teams as partners.",
    tags: ["React", "TypeScript", "Design systems", "Platform strategy", "Adoption"],
    confidentiality:
      "This case study uses approved aggregate measures and a conceptual operating model. Internal repositories, product details, source code, and implementation diagrams are intentionally excluded.",
  },
  {
    slug: "ai-platform-observability",
    title: "From Design System Observability to Platform Intelligence",
    context: "AI-native platform intelligence and strategic partnerships",
    organization: "Money Forward, Inc.",
    period: "Within current role",
    summary:
      "Turning design system adoption into an observable platform operation, and extending the established workflow toward evidence-informed product-team partnerships and cross-product UI health.",
    contribution:
      "I developed an AI-agent-powered analysis workflow and established monthly monitoring of adoption, usage patterns, and potential upgrade impact. I am now extending integration and design token usage analysis and developing a dashboard to inform evidence-based strategic partnerships with product teams.",
    challenge:
      "In a large organization, package installation alone does not explain whether a design system is truly adopted or how its components are used. Manual inspection does not scale, and incomplete evidence makes upgrades and support reactive.",
    approach: [
      {
        title: "Discover",
        description:
          "Search a broad repository landscape for signals that identify likely design system usage.",
      },
      {
        title: "Confirm and analyze",
        description:
          "Confirm adopters before performing component- and prop-level usage analysis, keeping the workflow grounded in repository evidence.",
      },
      {
        title: "Turn analysis into operations",
        description:
          "Produce monthly monitoring that supports usage review, upgrade-risk awareness, and proactive assistance for product teams.",
      },
    ],
    evidence: [
      { value: "140+", label: "repositories searched by the analysis workflow" },
      { value: "Monthly", label: "monitoring cadence for platform decisions" },
      { value: "Component + prop", label: "usage detail for confirmed adopters" },
    ],
    outcome:
      "The established workflow provides a feedback loop for confirmed adoption, component usage, and potential upgrade or support needs. The partnership dashboard is in development, and agentic cross-product UI health management is in the design stage; their outcomes have not yet been measured.",
    reflection:
      "AI is most valuable here as part of a bounded system. The next question is how to turn technical and collaboration evidence into constructive team partnerships, and how to assess UI quality even where the shared design system is not used. Recommendations should support human judgment, not employee monitoring.",
    tags: ["AI agents", "Repository analysis", "Observability", "Developer experience", "Platform operations", "Design tokens", "Strategic partnerships", "UI health"],
    confidentiality:
      "The workflow is described at an operating-model level. Internal prompts, credentials, repository identities, source code, and security boundaries are not disclosed.",
  },
  {
    slug: "themeable-component-architecture",
    title: "Themeable Component Architecture",
    context: "Shared primitives across multiple product identities",
    organization: "ZENKIGEN Inc.",
    period: "2020 - 2024",
    summary:
      "Designing a UI system that allowed multiple product identities to share core implementations without duplicating the underlying component architecture.",
    contribution:
      "I designed and developed the component model, built reusable React and TypeScript components, supported Storybook-based development, and bridged design decisions with implementation constraints.",
    challenge:
      "An early-stage product organization needed to move quickly while supporting different brand expressions. Copying UI implementations would increase drift, maintenance cost, and design-engineering friction.",
    approach: [
      {
        title: "Separate structure from expression",
        description:
          "Keep reusable primitive behaviour in shared implementations while moving brand-specific decisions into a theme layer.",
      },
      {
        title: "Build a shared design-engineering language",
        description:
          "Use Storybook and technical guidance to connect component architecture with design intent and implementation reality.",
      },
      {
        title: "Extend the system to data",
        description:
          "Create SVG-based chart components that communicate analytical insights within the same product-quality framework.",
      },
    ],
    evidence: [
      { value: "Shared core", label: "reusable primitives across product identities" },
      { value: "Theme layer", label: "brand-specific styling without core duplication" },
      { value: "Storybook", label: "component-driven development and documentation" },
    ],
    outcome:
      "The architecture supported product variation while keeping the implementation model coherent, giving design and engineering a reusable foundation for continued delivery.",
    reflection:
      "This work established the pattern that continues through my platform practice: shared systems succeed when technical reuse and product expression are designed together.",
    tags: ["React", "TypeScript", "Storybook", "Theming", "SVG visualization"],
    confidentiality:
      "Production screens and business data are omitted. The architectural description is reconstructed from approved career materials.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
