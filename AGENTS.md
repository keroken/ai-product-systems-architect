# Repository instructions

## Context and review

- Read [the development handoff](docs/NEXTSTAGE_DEVELOPMENT_HANDOFF.md), [the Phase 3C reconciliation and plan](docs/design-system/phase3c-plan.md), `README.md`, and applicable phase documentation before changing the implementation. Reconcile roadmap claims with current code, Git history, and actual test evidence.
- NextStage is Kenichi Shinagawa's original personal design system and portfolio. Keep the career narrative primary, public content in English, and professional achievements distinct from development work, prototypes, and planned concepts.
- Preserve approved career metrics, their measurement methodology and limitations, existing routes, links, and SEO. Do not alter public claims without the owner's approval. Never disclose confidential employer data, internal implementations, credentials, or personal data. Use synthetic/example data for public demonstrations.

## Engineering conventions

- Use the existing Next.js App Router, React, TypeScript, Tailwind CSS, and pnpm stack. Use fnm on the Mac and respect the committed lockfile and pinned CI tooling. Use an isolated Python environment for the existing Playwright suite.
- Keep canonical tokens in `src/design-system/tokens/source.json` and component contracts in `src/design-system/contracts/components.json`. Regenerate derived CSS, TypeScript, and public manifest with `pnpm ds:build` after intentional contract changes, then run `pnpm ds:check`. Commit sources and generated artifacts together after review. Never edit generated files by hand.
- Dogfood the shared registry in the portfolio and gallery. Preserve Vancouver as the default identity, the supplied palettes and reviewed supporting colors, independent theme/appearance selection, scoped specimens, responsive layouts, semantic HTML, keyboard focus, and reduced motion.
- Any agent composition must be bounded by an explicit allowlisted contract and reuse actual registry components. Validate untrusted data before rendering. Disallow raw markup, arbitrary styles, handlers, unrestricted URLs, and generated code execution. Keep future MCP tools local/read-only and their inputs and outputs bounded.

## Verification and release

- Run relevant `pnpm ds:check`, `pnpm ds:test`, `pnpm lint`, and `pnpm build` checks. Use the existing `tests/browser_quality.py` and workflow for browser, axe, and screenshot checks. Report the tested commit, environment, scope, results, and gaps. Historical fixtures, actual client runs, and automated accessibility checks must be described accurately; they do not establish live AI functionality or complete WCAG conformance.
- Screenshot capture is separate from visual regression. Review CI-generated screenshots using the matching runner/browser before proposing baselines. Commit approved baselines only with explicit owner approval; never rebaseline merely to make a CI check pass. Keep raw local test output, local environments, secrets, and unsanitized traces out of Git.
- Work in small reviewable changes on a branch or approved worktree. Inspect Git status first, preserve unrelated changes and stashes, and do not push, merge, publish, deploy, or approve visual baselines without Kenichi's approval. Obtain separate approval before changing local Codex MCP configuration or adding external services.
- Keep the development plan, relevant phase documentation, README, and evidence references current after approved milestones. Phase 3C implementation is gated on review of its reconciliation and proposed plan; Phase 3D is gated on completion and review of Phase 3C. Phase 4 implementation and controlled model evaluation are gated on the owner's approval of [the Phase 4 plan](docs/design-system/phase4-plan.md).
