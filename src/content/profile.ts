export const profile = {
  name: "Kenichi Shinagawa",
  roleLine:
    "Staff Frontend Platform Engineer | Design Systems & Platform Strategy | AI-Native Developer Experience",
  headline: "Shared UI systems for teams building at scale and with AI",
  introduction:
    "I build frontend platforms, design systems, and AI-native developer workflows that help multi-product teams ship consistent, accessible software faster.",
  summary:
    "My work connects React and TypeScript architecture with platform adoption, design-engineering collaboration, and observable developer workflows. I turn shared standards into practical systems that autonomous product teams can trust and use.",
  location: "Tokyo, Japan",
  relocation: "Open to relocation to Vancouver, BC",
  languages: "English and Japanese",
  email: "kenichi.shinagawa@gmail.com",
  linkedIn: "https://www.linkedin.com/in/kenichi-shinagawa",
} as const;

export const navItems = [
  { href: "/", label: "Index" },
  { href: "/case-studies", label: "Work" },
  { href: "/workflow", label: "AI-Native Practice" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
] as const;

export const capabilities = [
  "Frontend platform architecture",
  "Design systems and UI infrastructure",
  "Platform adoption and governance",
  "Developer experience and productivity",
  "AI-powered platform observability",
  "Cross-functional technical leadership",
] as const;

export const roleFits = [
  {
    title: "Staff / Principal Frontend Platform",
    description:
      "Scalable React and TypeScript architecture, shared UI infrastructure, adoption strategy, observability, and technical influence across autonomous teams.",
  },
  {
    title: "Design Systems Architect",
    description:
      "Component and token models, themeable architecture, accessibility, documentation, governance, measurement, and design-engineering collaboration.",
  },
  {
    title: "AI-Native Developer Experience",
    description:
      "Repository-scale analysis, design-system-aware workflows, bounded AI assistance, usage monitoring, and visible human review gates.",
  },
] as const;

export const principles = [
  {
    number: "01",
    title: "Treat the platform as a product",
    description:
      "Architecture matters, but adoption also depends on discoverability, enablement, feedback loops, evidence, and ongoing support.",
  },
  {
    number: "02",
    title: "Make contracts explicit",
    description:
      "Components, tokens, accessibility expectations, documentation, and versioning give both people and AI a trusted foundation.",
  },
  {
    number: "03",
    title: "Preserve team autonomy",
    description:
      "Shared standards should reduce repeated work without erasing the context and ownership of individual product teams.",
  },
  {
    number: "04",
    title: "Keep judgment visible",
    description:
      "AI can accelerate analysis and implementation, while product intent, architecture, risk, accessibility, and release quality remain human-owned.",
  },
] as const;
