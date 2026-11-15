export type Thought = {
  slug: string;
  title: string;
  summary: string;
  paragraphs: string[];
};

export const thoughts: Thought[] = [
  {
    slug: "design-systems-as-ai-infrastructure",
    title: "Design systems become AI infrastructure when their contracts are explicit",
    summary:
      "AI-generated interfaces are only as reliable as the platform knowledge that constrains them.",
    paragraphs: [
      "A design system has always encoded decisions: which components exist, how states behave, what accessibility requires, and how visual language becomes implementation. AI-assisted development makes the quality of those decisions more visible. When the contracts are implicit, generation produces plausible variation. When they are explicit, generation can produce work that belongs to the product.",
      "This shifts design-system investment beyond a component catalogue. Typed APIs, semantic tokens, usage guidance, examples, tests, and versioning become context for both developers and AI tools. The durable advantage is not faster code generation by itself. It is a stronger shared language that makes generated work reviewable, governable, and easier to improve.",
    ],
  },
  {
    slug: "adoption-is-a-platform-product-problem",
    title: "Adoption is a platform product problem, not a documentation problem",
    summary:
      "A shared platform succeeds when teams can see its value, integrate it safely, and influence how it evolves.",
    paragraphs: [
      "Good documentation is necessary, but it cannot compensate for unclear value, difficult migration paths, or weak feedback loops. Platform teams need the same product disciplines as customer-facing teams: understand users, reduce friction, make tradeoffs visible, measure real behaviour, and support change over time.",
      "In a multi-product organization, adoption also depends on trust. Shared standards must solve repeated problems without ignoring local constraints. That means working with teams, not simply publishing rules to them. Repository-level evidence, direct support, and clear upgrade impact turn adoption from advocacy into an operating practice.",
    ],
  },
  {
    slug: "ai-increases-value-of-judgment",
    title: "AI increases the value of judgment, observability, and review gates",
    summary:
      "When production becomes cheaper, deciding what should be produced becomes more important.",
    paragraphs: [
      "AI can generate variants, scaffolds, tests, and documentation faster than a team can responsibly review them. The bottleneck moves from producing output to establishing context, evaluating quality, and understanding consequences across a product system.",
      "An AI-native workflow should therefore make judgment visible. Product intent, architectural fit, accessibility, data boundaries, and release quality need explicit owners and review gates. Observability closes the loop by showing where generated or assisted work is actually used and where the platform needs to evolve. Speed matters, but accountable learning is the more durable capability.",
    ],
  },
];
