# NextStage — Portfolio Development Handoff

**Prepared:** 2026-12-21 | **Owner:** Kenichi Shinagawa

**Repository:** `keroken/ai-product-systems-architect`  
**Production:** https://kenichishinagawa.com/  
**Parent initiative:** Vancouver Career Transition 2026–2027

This document transfers the approved direction and development history from ChatGPT to the local Codex workspace. Treat the current checkout and its verified Git history as the source of truth for actual implementation; this document is a roadmap and checkpoint, not proof that a change is deployed. Reconcile it with the checkout before implementing anything.

## 1. Mission and positioning

Build a living portfolio that demonstrates, rather than merely describes, Staff/Principal-level frontend platform engineering, design systems architecture, developer experience and AI-native UI delivery. The core value proposition is the ability to build and evolve scalable UI platforms that enable many product teams to deliver accessible, consistent, reliable software with measurable productivity improvements. Show how observability, evidence-based strategic partnerships and agentic UI health management extend component infrastructure into organizational capabilities.

The portfolio has two audiences: hiring managers should understand business impact and seniority quickly; engineers should be able to inspect implementation details, architectural trade-offs and reproducible evidence. Keep the career narrative primary. Public content and technical artifacts are in English; strategic discussion with Kenichi may be in Japanese. Use the Ping Identity Staff/Principal frontend-platform opportunity as a competency benchmark, not as the sole target or a claim that the vacancy is still open.

NextStage is an original personal project, not Money Forward's internal design system. It marks a new chapter in Kenichi's career. Its central proposition: **a design system that humans and AI can both understand, use and improve within verifiable design contracts.**

## 2. Confirmed direction and boundaries

- Shared components, independent visual expression. Standardize contracts and accessibility semantics, not every composition. Favor adaptability and adoption over rigid style enforcement.
- Versioned, machine-readable semantic tokens, component contracts and constrained composition rules are inputs to deterministic tooling. The gallery and portfolio must use the same actual component implementations.
- Default identity: Vancouver, inspired by evergreen forests, mountains and coastal air. Alternative identities: Editorial (warm editorial neutrals) and Tokyo (contemporary pop with Japanese traditional color associations). Theme identity and light/dark/system appearance are independent; preserve persistent global selection and scoped gallery previews.
- Approved Vancouver source colors: `#163C35`, `#38705C`, `#92AF99`, `#78AFBF`, `#405E77`, `#D5D6CC`, `#C48A54`. Tokyo source colors: `#243A6B`, `#D94C3F`, `#E8A6B1`, `#F2E7D4`, `#73865B`, `#3AAAB6`, `#292B33`. Supporting accessible colors and actual mappings are maintained in the checkout's canonical token source. Do not silently overwrite user refinements.
- Maintain the architectural-monograph/editorial visual direction. Avoid decorative AI imagery, gratuitous effects and unnecessary redesigns. Keep semantic roles, responsive layouts, keyboard behavior, focus and reduced motion intact across themes.
- Use Next.js App Router, React, TypeScript, Tailwind CSS and pnpm. Do not introduce a framework rewrite, overlapping styling system or independently published package without justification. The user's Mac uses fnm and pnpm; CI should use its explicitly pinned compatible versions. Python tooling can use uv.
- Never expose private company source, product/team names, internal Slack/GitHub/Notion/Calendar data, credentials or personal data. Use original or synthetic artifacts with honest labels. The existing workflow demo is deterministic, not a production company system or live AI service.
- Keep current routes, links, SEO and approved career claims. Do not equate prototype work or plans with production experience, or automated checks with WCAG certification.
- No automatic publish/merge/push/deployment without Kenichi's approval. Prefer a branch or reviewable worktree/PR; preserve existing uncommitted changes.

## 3. Career evidence to preserve

The authoritative public wording is in `src/content`, including `metrics.ts`, `case-studies.ts`, `case-study-depth.ts`, `profile.ts`, `experience.ts` and `thinking.ts`. Do not adjust metrics to make a stronger impression. The published Money Forward comparison is 48.8% lower measured UI implementation time and 61.4% lower measured UI design time, with 14.9%/30.9% higher engineering/design composite quality scores respectively. Four frontend engineers and four designers performed back-office UI tasks with and without MFUI, using counterbalanced order (two participants per group in each order); individual improvement rates were averaged. Work time and five-point rubric-based quality were evaluated; human and AI quality scores were averaged. Small samples and task scope limit generalization. These figures are not NextStage evaluation results.

Preserve the two architecture decisions as examples of leadership: (1) extending the original business-domain design system to consumer products through color-token analysis and CLI-based theme switching; (2) relaxing implementation constraints to enable adoption in existing products, while pursuing design standardization through partnership with designers. The existing strategic-partnership dashboard work uses integration/token usage and collaboration signals; broader agentic UI health management is under design. Distinguish established experience, ongoing development and concepts.

## 4. Status at handoff

| Phase | Scope | Status |
|---|---|---|
| 1 | Career positioning, content and workflow narrative | Deployment confirmed by owner |
| 2 | Evidence-rich cases, experiment methodology and technical trade-offs | Deployment confirmed by owner |
| 3A | NextStage token foundation, shared primitives, foundations/component gallery | Deployment confirmed by owner |
| 3B | Broader dogfooding, patterns, quality infrastructure, Vancouver/Editorial/Tokyo and appearance switching | Deployment confirmed by owner; browser/CI outcomes and visual baseline approval must be verified |
| 3C | Design-system-aware composition lab, constrained validation, read-only MCP and recorded evidence | Patch prepared and static checks passed in authoring environment; **application, deployment and full browser/client testing not confirmed** |
| 3D | Figma interoperability and a real design-to-code validation workflow | Proposed next milestone, not implemented |
| 4 | Public case study and measured comparative agent workflow | Proposed after verifiable 3C/3D evidence |

The Phase 3C patch already exists as `portfolio-phase3c-nextstage-ai-lab.patch` in ChatGPT saved files. Download it separately only if needed. Do not reapply earlier phases or the patch if the checkout already has the implementation. The original Phase 3 brief is historical; this handoff supersedes its original starting-phase instruction. Preserve its design intent and the existing phase documents. A missing Phase 3C or AGENTS.md read from GitHub returned 404 at handoff; inspect locally rather than inferring that no work exists.

## 5. Repository map and engineering contracts

- `src/design-system/tokens/source.json`: canonical primitives, scales, theme/semantic mappings; generated CSS is not hand-edited.
- `src/design-system/contracts/components.json`: shared component contract; generated TypeScript contract data and public `public/nextstage/manifest.json` must agree. Eight registered components as of 3B.
- `src/design-system/contracts/composition.json` and `src/design-system/agent/validator.ts` (3C): canonical bounded composition specification and reusable validator. Strict allowlist, props, variants, required labels, legal child relationships and internal links; never allow raw markup, arbitrary CSS, event handlers, code execution or unrestricted URLs.
- `src/app/design-system/`: gallery overview, foundations, components, patterns, quality, and (3C) lab. Preserve other portfolio routes, including `/workflow`, `/case-studies`, `/thinking`, `/about` and sitemap.
- `scripts/nextstage.mjs`: deterministic generation and freshness checks. `pnpm ds:build` after deliberate source contract changes; commit sources and generated outputs together.
- `scripts/nextstage-mcp.mjs` (3C): minimal read-only stdio MCP adapter; inspect actual protocol support in code before claims. Tools: `list_components`, `get_component_contract`, `get_design_context`, `get_tokens`, `validate_composition`. No external model API, secrets or arbitrary file/write tools.
- `scripts/nextstage-validate.mjs`, `scripts/record-nextstage-run.mjs` (3C): validation CLI and reproducible protocol replay. `public/nextstage/evidence/` records initial/corrected proposals and run report; `public/nextstage/examples/` provides valid and invalid fixtures. Preserve historical traces if context changes; create newly dated evidence instead of silently rewriting history.
- `docs/design-system/phase3a.md`, `phase3b.md`, `phase3c.md` (where present): decisions, scope, limitations; README describes existing development workflow.
- `tests/nextstage.test.mjs`, `tests/composition.test.mjs` (3C), `tests/browser_quality.py`, `tests/requirements.txt`, `.github/workflows/nextstage-quality.yml`: deterministic checks, browser/axe/screenshot runner, dependencies and CI. Screenshot baselines are approved separately, not assumed.

## 6. First Codex milestone: reconcile and finish Phase 3C

1. Inspect applicable AGENTS files, Git status, branch/HEAD/remotes, README, phase docs, package scripts, tokens/manifest and lab implementation. Verify what has already been applied, published or tested; do not discard user changes. Review CI results if authorized. Summarize differences between this document and current repository.
2. Add this plan to `docs/NEXTSTAGE_DEVELOPMENT_HANDOFF.md` and create or conservatively update a concise root `AGENTS.md` to refer to it, preserving any existing instructions. Review before committing. If the repository already has a plan/AGENTS structure, use that instead of duplicating it.
3. If 3C is missing, obtain the existing patch from Kenichi, inspect it and run `git apply --check /path/to/portfolio-phase3c-nextstage-ai-lab.patch` before applying on a clean review branch. If the patch does not match, reconcile with the user, not with a blind overwrite. If already present, skip applying it.
4. Run the actual repo commands below, fix failures and record environment, commit, commands and results. The authoring run for the 3C candidate passed 17 deterministic tests, 114 selected opaque contrast-pair checks, lint, TypeScript, production build and HTTP route checks. These are historical candidate results, not current-checkout or production results. Browser, full accessibility, visual baseline, external MCP host and deployment verification were not established by that run.
5. Execute browser checks on the local Mac or CI. Review all existing theme/mode combinations, representative desktop and narrow layouts, keyboard focus, theme persistence, lab failure/correction and the actual screenshot artifacts. Do not claim visual regression passed if baselines are absent. Approve stable baselines only after reviewing screenshots on the same runner/browser as comparison. Record axe scope and manual accessibility review separately.
6. Configure a **local** Codex MCP client to launch the fixed script with an absolute path and compatible `node` executable; ensure current generated manifest. Follow the current Codex MCP configuration docs and user approval. Verify real client discovery and tool calls (not only the subprocess replay). Run one fresh user-intent task: retrieve context, propose valid bounded composition, validate and preview. Record sanitized prompt, actual model/tool when known, date, manifest hash, request/response traces, first output, errors (if any), corrected output, tests and limitations. Never intentionally manufacture failures and present them as spontaneous. Existing seeded-negative trace is labeled as such. No live public AI endpoint is required.
7. Present reviewable diff, actual quality results/screenshots, open issues and recommended release steps. Only after approval merge/deploy, then verify the live site. Do not move to 3D before review.

### Local checks (adapt to current checkout)

```bash
pnpm install --frozen-lockfile
pnpm ds:check
pnpm ds:test
pnpm lint
pnpm build
# With Phase 3C present:
pnpm ds:validate public/nextstage/examples/ui-health-valid.json
pnpm ds:evidence
```

Browser runner (Linux CI equivalent is defined in the workflow):

```bash
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install -r tests/requirements.txt
python -m playwright install chromium
pnpm start --hostname 127.0.0.1 --port 3000
# In a second terminal, in the same checkout and activated environment:
python tests/browser_quality.py
```

Use an available port if necessary and adjust the test runner via its supported configuration. Inspect current dependency and browser versions; don't upgrade unnecessarily. CI artifacts under `test-results/nextstage/` are run-specific. Keep secrets, local environments and unnecessary raw artifacts out of Git. The existing 3C MCP adapter is a narrow protocol implementation, not certified interoperability. See the actual phase docs. Current official guidance for Codex repository instructions: https://learn.chatgpt.com/docs/agent-configuration/agents-md.

## 7. Proposed next milestones (seek owner approval)

### Phase 3D — Figma interoperability / design-to-code

- Agree on source-of-truth direction and conflict/change policy before implementing sync. Recommended initial approach: canonical repo token contract -> Figma variables and collections/modes, with reviewed pull-back changes rather than unregulated bidirectional synchronization. Confirm Figma capability/account permissions and tool availability first.
- Define stable identifiers, typed values, aliases, semantic roles and theme/mode mappings. Preserve user-supplied palettes. Build a small reproducible synchronization or export/import path and detect missing variables, differences, naming drift and invalid references.
- Create original Figma specimens based on NextStage primitives, documenting the connection between design intent and implementation. Demonstrate one representative design-to-code generation with the same contract, actual code preview and quality checks. Distinguish real integration from exported fixtures or manual steps. Do not expose credentials or Money Forward assets.
- Deliver a visual architecture explanation and traceable workflow; compare actual generated code/contract fidelity and identify limitations. No claim of successful roundtrip until measured.

### Phase 4 — Evidence and portfolio case study

- Consolidate NextStage as an original public engineering case study: problem, architecture, adoption/flexibility trade-offs, theme boundaries, dogfooding, human/agent contracts, quality gates, and limitations.
- Optional controlled agent evaluation: frozen task requirements, same model/config/time budget with vs without the contract. Track first-pass validity, corrections, time, real component reuse, automated checks and human rubric, with sample sizes and limitations. Do not reuse MFUI productivity figures as NextStage findings.
- Evaluate whether packaging, Storybook, additional CI capabilities or a live model experience are warranted by demonstrated need. Any live endpoint requires explicit approval, a security/privacy/cost plan and safe error handling; do not add one by default.
- Review the new site with the hiring strategy in ChatGPT. Update Resume/LinkedIn only with accomplishments actually demonstrated and verified, identifying NextStage as a personal project.

## 8. Suggested minimal AGENTS.md guidance

Merge, do not overwrite. Keep stable conventions here and phase-specific details in the plan and relevant ADRs:

- Read `docs/NEXTSTAGE_DEVELOPMENT_HANDOFF.md`, `README.md`, applicable phase docs and current code before implementing. Reconcile status with Git and actual checks.
- Preserve approved content/metrics, routes and Vancouver-default NextStage design identity. English public content. No confidential data or inflated claims.
- Use canonical token and component contracts; regenerate derived artifacts; dogfood registry components. Preserve theme/mode independence, semantics, keyboard and responsive behavior. Do not execute arbitrary agent-generated code.
- Use fnm/pnpm on the Mac, respect repo lockfile, and use the existing Python/Playwright workflow. Run relevant checks and explicitly report test gaps. Do not conflate fixtures, recorded runs and live model features.
- Work in small reviewable changes. Do not discard unrelated work, modify public claims, approve screenshot baselines, publish, push, merge or deploy without owner approval.
- Keep plan status, ADRs and README current after approved milestones. Record actual test/evidence identifiers in the repository. Use the public site for demonstration and the code repository for implementation truth.

## 9. Ownership and ongoing workflow

ChatGPT remains the career strategy and independent portfolio review partner; Codex becomes the main development environment for design/architecture iteration, code, local browser verification, MCP integration, Git and release preparation. The Git repository is the single source of truth for the implementation and development roadmap after import. Avoid running competing patches or maintaining duplicate plans in ChatGPT and Codex. Share milestone summaries, reviewed screenshots or commit references back to ChatGPT when they affect career positioning.

**Initial deliverable from Codex:** repository-state reconciliation and a proposed Phase 3C completion checklist, with the import diff. After approval, implement and verify the checklist, not the entire future roadmap in one pass.
