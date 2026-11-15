export type WorkflowOutput = {
  title: string;
  items: string[];
};

export const workflowSteps = [
  {
    number: "01",
    title: "Establish trusted platform contracts",
    description:
      "Define the components, tokens, accessibility expectations, documentation, and versioning that make quality repeatable.",
    signal: "Foundation",
  },
  {
    number: "02",
    title: "Give AI bounded context",
    description:
      "Connect assistance to approved components, usage guidance, code patterns, and explicit quality criteria.",
    signal: "Acceleration",
  },
  {
    number: "03",
    title: "Keep decision gates visible",
    description:
      "Make product intent, architecture, risk, accessibility, and release quality clearly human-owned.",
    signal: "Judgment",
  },
  {
    number: "04",
    title: "Observe real adoption",
    description:
      "Track repository coverage, component usage, upgrade impact, and support needs to improve the platform over time.",
    signal: "Learning",
  },
] as const;

export function buildWorkflowOutput(productIdea: string): WorkflowOutput[] {
  const idea = productIdea.trim() || "an AI-powered product workspace";

  return [
    {
      title: "Product brief",
      items: [
        `${idea} helps a focused user group move from unclear intent to a concrete next action.`,
        "The MVP should prove value through one memorable workflow before expanding into a broader platform.",
      ],
    },
    {
      title: "UX assumptions",
      items: [
        "Users need clear states: draft, reviewed, approved, and shipped.",
        "The interface should make AI confidence, source material, and required human review visible.",
      ],
    },
    {
      title: "Component map",
      items: [
        "Idea intake form, output summary, decision log, checklist panel, review status, and export actions.",
        "Shared primitives: page shell, section header, card, badge, form control, and empty state.",
      ],
    },
    {
      title: "Design system contracts",
      items: [
        "Use semantic tokens for surface, foreground, border, muted, accent, success, and warning states.",
        "Define component behaviour, accessibility, type scale, spacing, and focus expectations before composing screens.",
      ],
    },
    {
      title: "Frontend architecture",
      items: [
        "Start with server-rendered content, typed data, and isolated client components for interaction.",
        "Keep future model integration behind a small service boundary so the UI contract remains stable.",
      ],
    },
    {
      title: "AI-assisted implementation",
      items: [
        "Generate first-pass variants from product and platform constraints, then review for quality and accessibility.",
        "Use AI for test scaffolds, documentation drafts, and edge-case exploration within an approved component vocabulary.",
      ],
    },
    {
      title: "Quality and accessibility",
      items: [
        "Verify keyboard flow, focus states, contrast, responsive wrapping, loading states, and empty states.",
        "Run automated checks and manual review before assisted work becomes a product commitment.",
      ],
    },
    {
      title: "Human decision gates",
      items: [
        "Approve the target user, MVP promise, risk threshold, data boundaries, and launch quality bar.",
        "Review any AI-generated plan before it becomes architecture, production code, or a release decision.",
      ],
    },
  ];
}
