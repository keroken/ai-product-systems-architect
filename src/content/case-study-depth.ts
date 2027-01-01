type ModelStep = { title: string; detail: string };
type Decision = { question: string; context?: string; alternative?: string; rationale: string; tradeoff: string; outcome?: string };
type CaseStudyDepth = {
  modelTitle: string;
  modelNote: string;
  model: ModelStep[];
  decisions: Decision[];
  evidenceScope: string[];
  next?: { title: string; description: string; href?: string; label?: string };
};

export const caseStudyDepth: Record<string, CaseStudyDepth> = {
  "company-wide-ui-platform": {
    modelTitle: "One shared implementation, multiple product contexts",
    modelNote: "Conceptual view of the theme architecture and its adoption strategy, not a reproduction of internal systems.",
    model: [
      { title: "Shared UI foundations", detail: "Reusable React and TypeScript components across autonomous product teams" },
      { title: "Color-token theme selection", detail: "CLI-based theme switching separates product-specific color choices from shared implementation" },
      { title: "Business and consumer products", detail: "A shared component foundation with distinct visual requirements and adaptable integration" },
    ],
    decisions: [
      {
        question: "Single-domain styling or a themeable shared platform?",
        context: "The original platform standardized both design and implementation for business-domain products. Consumer products had different visual requirements and could not use the library as-is.",
        alternative: "Retain a business-specific library, limiting reuse across product domains.",
        rationale: "I analyzed the color tokens and implemented CLI-based theme switching so the same UI foundation could support product-specific color themes.",
        tradeoff: "A single theme is simpler to maintain. Multiple themes introduce additional token contracts, validation and maintenance requirements, but broaden the platform's applicability without requiring separate component implementations.",
        outcome: "The shared platform became usable beyond the business domain, enabling broader reuse across product contexts.",
      },
      {
        question: "Enforce standard styles or design for incremental adoption?",
        context: "The original library worked well for new products but was difficult to integrate into existing interfaces with small design differences.",
        alternative: "Enforce standard styles through component implementation, prioritizing immediate visual consistency.",
        rationale: "I led alignment around design-led standardization and adaptable implementation. Engineers could tailor integration to existing product needs while designers were encouraged to align with shared standards through collaboration and demonstrated benefits.",
        tradeoff: "Flexible integration reduces migration friction but may allow visual variation to persist. Design-led alignment requires ongoing partnership; rigid implementation can discourage teams from adopting the platform at all.",
        outcome: "Existing products began using the library, which gained acceptance as an internal standard. This is a qualitative adoption outcome, not a quantified causal estimate.",
      },
    ],
    evidenceScope: [
      "40+ SaaS products describe the platform environment, not the number of products personally delivered or independently confirmed as adopters.",
      "47 repositories is a reported adoption count; repositories and products are different units. The count is not attributable solely to either architectural decision.",
      "Productivity and quality outcomes come from comparative evaluations, discussed separately in the impact case study.",
    ],
    next: { title: "Explore the measured impact", description: "See the time and UI quality comparisons, including their interpretation and limits.", href: "/case-studies/measuring-design-system-impact", label: "View the productivity case study" },
  },
  "measuring-design-system-impact": {
    modelTitle: "A counterbalanced within-subject comparison",
    modelNote: "Eight participants, separated into two professional groups. The condition order was balanced within each group to reduce order and practice effects.",
    model: [
      { title: "Same task, two conditions", detail: "Four designers and four frontend engineers each repeated their role-specific back-office UI task with and without the shared design system." },
      { title: "Counterbalanced order", detail: "Within each group, two participants worked without the system first and two worked with it first." },
      { title: "Measure and aggregate", detail: "Measure task time and rubric-based quality. Average AI and human quality evaluations; compute participant-level improvement rates before group averaging." },
    ],
    decisions: [
      { question: "Why measure more than adoption?", rationale: "Repository adoption shows reach; a comparative evaluation can reveal whether reusable infrastructure reduces effort.", tradeoff: "A task-level comparison is bounded evidence, not a measurement of organization-wide cost savings." },
      { question: "Why evaluate quality together with time?", rationale: "A faster implementation is only a useful improvement if the resulting experience also meets quality expectations.", tradeoff: "A composite quality score can hide differences between individual dimensions. Without underlying scores, it cannot establish a standalone accessibility improvement or WCAG conformance." },
    ],
    evidenceScope: [
      "Reported relative changes: 48.8% and 61.4% reductions in time; 14.9% and 30.9% improvements in composite UI quality scores.",
      "Each participant’s without-system time is normalized to 100. The with-system bars represent mean participant-relative time, calculated from the mean individual improvement rates, not the ratio of group-average times.",
      "Each professional group contains four participants. Counterbalancing reduces but does not eliminate practice or carryover effects. Raw timings, score distributions, detailed rubric weights, and statistical uncertainty are not published; the findings are descriptive and not generalizable to all teams or attributable specifically to AI.",
    ],
    next: { title: "Connect measurement to architecture", description: "See how the shared platform supports independent product teams.", href: "/case-studies/company-wide-ui-platform", label: "View the platform architecture case study" },
  },
  "ai-platform-observability": {
    modelTitle: "From repository signals to actionable platform evidence",
    modelNote: "Conceptual operating model. The first three steps describe established analysis; the partnership and UI health work is separately identified as ongoing.",
    model: [
      { title: "Discover", detail: "Search the repository landscape for likely design system adoption" },
      { title: "Confirm and analyze", detail: "Confirm adoption before analyzing component and prop usage" },
      { title: "Report", detail: "Monthly monitoring informs usage review, upgrade risk and product-team support" },
    ],
    decisions: [
      { question: "Installation signal or confirmed usage?", rationale: "Discovery and confirmation are distinct steps. Granular analysis is performed where adoption has been confirmed, so dependency presence is not treated as proof of usage.", tradeoff: "Confirmation requires more analysis, but weak discovery signals alone may mislead upgrade and support decisions." },
      { question: "Adoption metrics or product health?", rationale: "The next direction is to combine integration and token usage evidence with team-level collaboration signals, and to assess UI health beyond adoption.", tradeoff: "The richer evidence requires careful interpretation, explicit limits, and product-team involvement. Collaboration data should not become individual performance scoring." },
    ],
    evidenceScope: [
      "140+ repositories were searched, not all confirmed as design system adopters.",
      "Monthly reporting and component- and prop-level analysis are established activities; the strategic partnership dashboard is in development.",
      "Agentic UI health management is in the design stage. No dashboard-driven improvement, automated remediation or health outcome is claimed.",
    ],
    next: { title: "Current exploration: UI health beyond adoption", description: "Examine a synthetic, deterministic concept showing why insufficient evidence and independent UI systems need different treatment. It is not a deployed agentic system.", href: "/workflow#ui-health", label: "Explore the UI health concept" },
  },
  "themeable-component-architecture": {
    modelTitle: "Separate structure from expression",
    modelNote: "Abstract reconstruction of the reusable primitive and brand-specific theme approach; not a reproduction of production APIs or implementation.",
    model: [
      { title: "Reusable primitives", detail: "Shared React and TypeScript component implementations" },
      { title: "Brand-specific themes", detail: "Product-specific styling separated from core component structure" },
      { title: "Product interfaces", detail: "Multiple product identities, with Storybook as a shared development language" },
    ],
    decisions: [
      { question: "Duplicate components or share the core?", rationale: "Separate reusable primitives from brand-specific styling so product identities can vary without duplicating central UI implementations.", tradeoff: "Shared primitives require careful API boundaries. Product-specific behavior may still need composition or extension rather than a theme change." },
      { question: "Design specification or component-driven collaboration?", rationale: "Reusable implementation and Storybook give designers and developers a shared way to discuss interfaces and behavior.", tradeoff: "Component documentation must evolve with implementation; static documentation alone does not guarantee product consistency." },
    ],
    evidenceScope: [
      "The architecture, reusable components, Storybook work, and SVG-based visualizations are documented professional experience.",
      "No numerical impact is reported for this case study; the Money Forward measurements do not apply to ZENKIGEN.",
      "The model illustrates the design separation without disclosing proprietary production component APIs.",
    ],
  },
  forma: {
    modelTitle: "Requirements become a reviewable design contract",
    modelNote: "A conceptual view of the current browser prototype. Screen previews use deterministic templates; this is not open-ended generation from a live AI model.",
    model: [
      { title: "Product intent", detail: "Structured requirements and an example product system define the starting context." },
      { title: "Versioned system contract", detail: "Tokens and component guidance are organized for agent consultation and future package use." },
      { title: "Template preview", detail: "A deterministic screen plan makes the selected system inspectable before implementation." },
    ],
    decisions: [
      { question: "Open-ended generation or explicit templates?", rationale: "Keep the current preview path deterministic so the system contract and resulting screen plan remain inspectable in the PoC.", tradeoff: "Templates constrain variety and are not evidence of model quality. They make the current behavior repeatable while leaving open-ended model generation as future work." },
      { question: "Automatic Figma sync or reviewed handoff?", rationale: "Use a connected Figma agent to exchange mapped token values, then check variable and component identity and stop on conflicts or unsupported derived-token changes.", tradeoff: "The manual, limited flow adds review effort and covers only mapped Cedar Button and Select tokens. It avoids implying that arbitrary Figma changes are synchronized safely." },
    ],
    evidenceScope: [
      "The Figma proof of concept covers mapped token values for Cedar Button and Select through a manual connected-agent handoff; it is not a background or direct API sync service.",
      "The portfolio walkthrough is an offline recording of a completed sandbox flow. It does not connect to a live Figma file or a language-model service.",
      "Example systems, contract flows, template previews, and package-export exploration demonstrate prototype behavior. No production adoption, productivity gain, or model-quality outcome is claimed.",
    ],
  },
};
