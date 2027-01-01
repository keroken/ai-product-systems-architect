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
      "Evolving a business-focused UI library into a reusable, adaptable platform for autonomous product teams with different visual and migration requirements.",
    contribution:
      "I shape the platform architecture and adoption strategy, including color-token analysis, CLI-based theme switching, and a design-led standardization approach. I build alignment across engineering, design, product management, and teams in Japan, Vietnam, and India.",
    challenge:
      "Autonomous product teams had evolved distinct technology stacks and UI designs. Earlier design standardization left teams maintaining separate UI components. The initial shared library covered business-domain designs and was easier to use for new products than to integrate into existing products.",
    approach: [
      {
        title: "Extend the shared foundation",
        description:
          "Analyze color tokens and introduce CLI-based theme switching to extend reuse beyond business-domain products.",
      },
      {
        title: "Design for adoption",
        description:
          "Separate design standardization from implementation rigidity. Support engineers in adapting existing products while partnering with designers on shared standards.",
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
      "The platform became usable beyond the business domain and gained acceptance among existing products as an internal standard. Separate comparative evaluations reported improvements in delivery time and UI quality; these figures describe platform value rather than the isolated effects of either decision.",
    reflection:
      "Shared implementation does not require identical visual expression, and design consistency does not require rigid integration. Platform leverage depends on making the shared path valuable enough for autonomous teams to adopt.",
    tags: ["React", "TypeScript", "Design systems", "Design tokens", "Theming", "Platform strategy", "Migration"],
    confidentiality:
      "This case study uses approved aggregate measures and a conceptual operating model. Internal repositories, product details, source code, and implementation diagrams are intentionally excluded.",
  },
  {
    slug: "measuring-design-system-impact",
    title: "Measuring the Business Impact of Design Systems",
    context: "Engineering productivity and UI quality",
    organization: "Money Forward, Inc.",
    period: "Within current role",
    summary:
      "A counterbalanced within-subject experiment with four designers and four frontend engineers, comparing back-office UI tasks with and without the shared design system.",
    contribution:
      "I lead the platform architecture and adoption strategy. Comparative evaluation provides evidence of the shared platform's value to both engineers and designers, alongside repository adoption and usage evidence.",
    challenge:
      "Adoption measures reach, not value. A platform can be widely installed without making delivery easier or improving the resulting experience. The meaningful question is whether teams can deliver equivalent UI work more efficiently while maintaining or improving quality.",
    approach: [
      {
        title: "Compare the same task",
        description: "Each of four designers and four engineers completed the same role-specific back-office UI task with and without the shared design system. Within each group, two participants started without the system and two started with it."
      },
      {
        title: "Evaluate quality alongside speed",
        description: "Measure task completion time and evaluate the resulting work against task-specific, five-point rubric criteria. UI quality included design fidelity, accessibility compliance, and interaction quality. AI and human evaluations were averaged.",
      },
      {
        title: "Interpret within scope",
        description: "Calculate improvement rates for each participant first, then average the rates within the designer and engineer groups. Interpret the results as task-level evidence, not production-wide or AI-specific productivity gains.",
      },
    ],
    evidence: [
      { value: "48.8%", label: "less engineering UI implementation time" },
      { value: "61.4%", label: "less UI design time" },
      { value: "14.9%", label: "higher engineering UI quality score" },
      { value: "30.9%", label: "higher design UI quality score" },
    ],
    outcome:
      "The comparative evaluations reported improvements in both time and measured UI quality. These are the same platform outcomes described in the architecture case study, not additional independent results.",
    reflection:
      "Treat productivity and quality as complementary dimensions of platform value. A credible platform strategy makes the measurement conditions visible, acknowledges uncertainty, and avoids generalizing a bounded comparison to every team.",
    tags: ["Developer productivity", "Design systems", "UI quality", "Accessibility", "Comparative evaluation"],
    confidentiality:
      "Only previously reported aggregate outcomes are shown. Internal tasks, participant-level data, and scoring artifacts are not disclosed. The number of participants and comparison design are reported; raw timings, detailed rubrics, and the full evaluation protocol are not published here.",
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

export const nextStageCaseStudy: CaseStudy = {
  slug: "nextstage",
  title: "NextStage — Designing a Verifiable AI-Native UI Platform",
  context: "Personal project · Design systems & AI-native developer experience",
  organization: "NextStage (personal project)",
  period: "December 2026",
  summary: "Building a shared UI foundation that connects design intent, React components, bounded AI composition, and human review through versioned contracts and verifiable evidence.",
  contribution: "I defined the design-system direction, theme architecture, evidence standards, Figma interoperability approach, and human review gates. I used Codex to assist with implementation and verification, and reviewed the resulting platform and release evidence.",
  challenge: "A UI platform must support designers, engineers, and AI clients. An agent can produce a plausible interface while violating a component contract, accessibility expectation, or interaction boundary. NextStage explores how a single source of design intent can make these decisions inspectable.",
  approach: [
    { title: "Share the foundation", description: "Generate semantic token mappings and a machine-readable manifest from repository-owned design sources. Use the same React registry in the portfolio, gallery, and composition renderer." },
    { title: "Bound agent composition", description: "Expose design context through a read-only local MCP adapter. Validate JSON against a versioned allowlist before rendering, with actionable issues for corrective attempts." },
    { title: "Verify with evidence", description: "Trace design-to-code specimens, test theme and appearance combinations, record observed agent attempts, and require human review before release." },
  ],
  evidence: [
    { value: "8", label: "shared registered primitives" },
    { value: "6", label: "theme and appearance combinations" },
    { value: "168", label: "Figma variable definitions verified by readback" },
    { value: "1,244", label: "checks passed in the Phase 3D main CI run" },
  ],
  outcome: "NextStage supports the live portfolio and its component gallery, an interactive composition lab, a read-only agent context adapter, and a verified Figma specimen workflow. These are documented personal-project engineering outcomes. The controlled agent study examines contract validity and task completion on synthetic briefs.",
  reflection: "The strongest platform boundary is one the designer, developer, agent, and reviewer can inspect together. A contract makes constraints explicit, while task intent, visual judgment, and the final decision remain human responsibilities.",
  tags: ["React", "TypeScript", "Design tokens", "AI composition", "MCP", "Figma", "Quality engineering"],
  confidentiality: "NextStage is my original personal project. Demonstration scenarios and evaluation tasks use synthetic data; the counts describe this repository and its own verification.",
};

export const formaCaseStudy: CaseStudy = {
  slug: "forma",
  title: "Forma — AI-Native Design System Generator",
  context: "Personal project · Design systems and AI-native developer experience",
  organization: "Forma (personal project)",
  period: "2026 — Present",
  summary: "A browser-based proof of concept that turns product requirements into versioned design-system contracts and screen previews, with a reviewed two-way Figma token workflow.",
  contribution: "I defined and built Forma as an exploration of how product intent can become explicit, versioned UI guidance for people and agents. I also prototyped a carefully scoped Figma token handoff and validation flow.",
  challenge: "AI-assisted product UI needs reusable design rules that stay understandable and reviewable across tools. The challenge is to make requirements, tokens, component expectations, and implementation previews connect without implying that a generated screen or a Figma handoff is automatically production-ready.",
  approach: [
    { title: "Capture product intent", description: "Use structured requirements and example product systems as inputs to a browser-based generator experience." },
    { title: "Create a versioned contract", description: "Represent design tokens and component guidance in a form intended to support agent consultation, review, and package export." },
    { title: "Review the Figma handoff", description: "Prototype a two-way token workflow for mapped Cedar Button and Select variables, with a connected Figma agent, identity checks, and conflict handling." },
  ],
  evidence: [
    { value: "3", label: "example design systems" },
    { value: "2-way", label: "reviewed Figma token workflow" },
    { value: "Button + Select", label: "mapped Cedar PoC scope" },
    { value: "Template-based", label: "deterministic screen previews" },
  ],
  outcome: "The prototype brings together an example-system catalog, requirements-led contract and preview flows, and package-export exploration. Figma validation covers mapped token values for Cedar Button and Select through a manual connected-agent handoff. The public walkthrough demonstrates a completed sandbox flow; it does not connect to a live Figma file or a language model.",
  reflection: "AI-native design systems need visible boundaries: the source of requirements, the versioned rules, and the review point between tools. Forma explores that contract and handoff model while keeping generation and synchronization claims within the prototype’s actual scope.",
  tags: ["Design systems", "AI-native developer experience", "Figma", "Design tokens", "Agent contracts", "Prototyping"],
  confidentiality: "Forma is an independent personal project. Its example systems and scenarios are synthetic and do not use employer product artifacts.",
};

export const personalProjects: CaseStudy[] = [formaCaseStudy, nextStageCaseStudy];
export const allCaseStudies = [...caseStudies, ...personalProjects];

export function getCaseStudy(slug: string) {
  return allCaseStudies.find((study) => study.slug === slug);
}
