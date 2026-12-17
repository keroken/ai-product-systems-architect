export type ExperienceEntry = {
  organization: string;
  role: string;
  period: string;
  summary: string;
  emphasis?: string[];
};

export const experience: ExperienceEntry[] = [
  {
    organization: "Money Forward, Inc.",
    role: "Design System / Frontend Platform Engineer (CTO Office)",
    period: "2024 - Present",
    summary:
      "Defining the vision, technical architecture, and adoption strategy for a company-wide frontend UI platform in a complex multi-product SaaS organization.",
    emphasis: [
      "React and TypeScript platform architecture",
      "Cross-functional and cross-border adoption",
      "AI-powered observability and developer tooling",
      "Developing evidence-based product-team partnership intelligence",
      "Designing agentic workflows for cross-product UI health",
    ],
  },
  {
    organization: "ZENKIGEN Inc.",
    role: "UI/UX Designer and Web Frontend Developer",
    period: "2020 - 2024",
    summary:
      "Designed and built a themeable component system, reusable React and TypeScript components, Storybook documentation, and SVG-based analytical visualizations.",
    emphasis: [
      "Themeable component architecture",
      "Design-engineering bridge",
      "Product and data visualization work",
    ],
  },
  {
    organization: "Earlier software and design work",
    role: "Frontend, full-stack, and UI/UX roles",
    period: "2019 - 2021",
    summary:
      "Built client web applications with React, Node.js, and Python Flask while designing and prototyping product interfaces.",
  },
] as const;

export const broaderLeadership = [
  "Eight years leading domestic and international collaboration as General Secretary of the Japan Evangelical Association.",
  "Five years in multicultural school governance as Vice Chair of the Board at Christian Academy in Japan.",
  "A prior career spanning architecture, education, and organizational leadership.",
] as const;

export const education = [
  "Rhode Island School of Design - Bachelor of Architecture and Bachelor of Fine Arts",
  "Digital Hollywood University - UI/UX Design Diploma",
  "G's Academy Tokyo - Web Development Bootcamp",
  "freeCodeCamp - Full Stack Web Development Certification",
  "Tokyo Christ Uniting Seminary - Master of Divinity",
] as const;
