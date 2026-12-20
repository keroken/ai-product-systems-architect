export const profile = {
  name: "Kenichi Shinagawa",
  roleLine:
    "Frontend Platform Engineer | Design Systems Architecture | AI-Native Developer Experience",
  headline: "Building intelligent platforms for better software.",
  introduction:
    "I build and scale design systems and AI-native developer platforms that enable engineering organizations to deliver accessible, consistent, high-quality software with measurable improvements in productivity.",
  summary:
    "At Money Forward, I lead shared frontend platform architecture and adoption strategy. My work connects React and TypeScript architecture with measurable quality, developer enablement, and AI-powered observability. I am extending that practice toward evidence-based strategic partnerships and cross-product UI health management.",
  location: "Tokyo, Japan",
  relocation: "Open to relocation to Vancouver, BC",
  languages: "English and Japanese",
  email: "kenichi.shinagawa@gmail.com",
  linkedIn: "https://www.linkedin.com/in/kenichi-shinagawa",
} as const;

export const navItems = [
  { href: "/", label: "Index" },
  { href: "/case-studies", label: "Work" },
  { href: "/design-system", label: "Design System" },
  { href: "/workflow", label: "AI-Native Practice" },
  { href: "/thinking", label: "Thinking" },
  { href: "/about", label: "About" },
] as const;

export const capabilities = [
  "Frontend platform architecture",
  "Design systems and UI infrastructure",
  "Platform adoption and governance",
  "Developer experience and productivity",
  "AI-powered platform intelligence",
  "Agentic UI health management (current design work)",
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
      "Repository-scale analysis, design-system-aware code generation, MCP, platform intelligence, and human-reviewed agentic workflows for cross-product UI health.",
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
