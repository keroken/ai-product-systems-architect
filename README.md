# Kenichi Shinagawa Portfolio

English-language portfolio for Vancouver Staff and Principal Frontend Platform, Design Systems Architecture, and AI-Native Developer Experience opportunities.

## Positioning

Kenichi builds and scales design systems and AI-native developer platforms that enable engineering organizations to deliver accessible, consistent, high-quality software with measurable improvements in productivity. The portfolio extends established observability work toward strategic partnerships (in development) and agentic UI health management (in design).

The site leads with established market language - Frontend Platform Engineer, Design Systems Architecture, and AI-Native Developer Experience - while preserving exact employment titles in the experience content.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Static generation for all public pages
- Local deterministic workflow and UI health concept demos with no external model or company data

## Routes

- `/` - positioning, quantified impact, current initiative, selected company work, and independent projects
- `/case-studies` - company experience and independent projects, presented separately
- `/case-studies/[slug]` - company and personal project case studies, statically generated
- `/workflow` - AI-native platform operating model, synthetic UI health assessment concept, and delivery scaffold
- `/thinking` - complete short-form notes
- `/about` - career arc, broader leadership, education, and contact
- `/sitemap.xml` and `/robots.txt` - search metadata
- `/opengraph-image` - generated social preview

## Content Architecture

Typed content lives in `src/content`:

- `profile.ts`
- `metrics.ts`
- `case-studies.ts`
- `case-study-depth.ts` — technical rationale, conceptual models, evidence scope, and measurement presentation
- `thinking.ts`
- `experience.ts`

The public narratives use approved aggregate evidence from Kenichi's career profile and verified Canadian resume. Confidential repository names, product details, company source code, prompts, and internal architecture are excluded.

## Development

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
pnpm ds:check
pnpm ds:test
pnpm lint
pnpm build
```

For ongoing development, see [repository instructions](AGENTS.md), the [NextStage development handoff](docs/NEXTSTAGE_DEVELOPMENT_HANDOFF.md), and the [Phase 3C reconciliation and completion plan](docs/design-system/phase3c-plan.md) for implementation, verification and release status.

## Release Checklist

1. Review all public metrics against the content source ledger.
2. Run design-system checks, lint, production build, and relevant phase-specific tests.
3. Check desktop and mobile layouts, themes, navigation, links, and workflow interactions. Review matching CI screenshots before proposing visual baselines.
4. With the owner's approval, push the review branch, open or update its pull request, and verify CI and the Vercel preview.
5. Merge or deploy only after owner approval, then verify the deployed commit and site at `https://kenichishinagawa.com`.

## NextStage — Phase 3A

The portfolio now consumes an original token-driven foundation. Vancouver is the default brand theme and follows the system light/dark preference. Gallery previews can override appearance locally; At the Phase 3A milestone, a global preference switch and alternate brand themes were future work (implemented in 3B below).

- `/design-system` — architecture and live specimen
- `/design-system/foundations` — palette, theme preview, semantic mappings and scales
- `/design-system/components` — seven shared React primitives with contracts and examples
- `/nextstage/manifest.json` — generated machine-readable design context

Run `pnpm ds:build` after editing token, component or composition contract JSON. Commit the relevant generated CSS, TypeScript contract constants and static JSON together. `pnpm ds:check` validates references, example variants and sizes, selected contrast pairs and generated artifact freshness. Build runs this check through prebuild. Human review remains necessary for semantic behavior and accessibility.

See `docs/design-system/phase3a.md` for boundaries and migration notes.

## NextStage — Phase 3B

Vancouver remains the default, with Editorial and Tokyo as alternate identities. The header Appearance menu persists theme and appearance mode separately; gallery previews have their own scoped controls. Patterns reuse live portfolio compositions. Quality exposes the generated manifest's contrast checks and their limitations.

- `/design-system/components` — eight shared primitives, including Select, with theme/mode-specific interactive specimens
- `/design-system/patterns` — existing portfolio compositions reused as patterns
- `/design-system/quality` — deterministic contract and contrast evidence, including scope and limits

```bash
pnpm ds:build
pnpm ds:check
pnpm ds:test
pnpm lint
pnpm build
```

Browser and visual checks (see docs/design-system/phase3b.md):

```bash
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
pnpm start --hostname 127.0.0.1 --port 3000
# in another terminal:
python tests/browser_quality.py
```

CI uploads screenshots and a JSON report. Screenshot comparison is enabled per file only after a matching baseline has been approved and committed in `tests/visual-baselines`. Capturing a screenshot does not establish a visual regression pass.

To review failed comparisons from a completed GitHub Actions run, use the GitHub CLI (`gh`) while authenticated in this repository:

```bash
pnpm visual:baseline:update --run <workflow-run-id>
```

This downloads the `nextstage-quality` artifact and stages only failed screenshots in the ignored `test-results/nextstage-baseline-review/<workflow-run-id>/` directory. Review those CI captures first. After approving the visual changes, rerun with `--apply` to replace only the failed baseline files. Baseline-pending screenshots are never added by this command.

## NextStage — Phase 3C

`/design-system/lab` provides an editable JSON composition, validation feedback and a preview using the production registry. It includes a deterministic local MCP protocol replay with a deliberately seeded failure and a corrected assistant-authored proposal, plus a separately recorded real Codex MCP session with two observed correction steps. All examples are synthetic, and the editor runs locally in the browser.

The read-only local MCP adapter is launched with `node scripts/nextstage-mcp.mjs` (or the absolute path when configuring an MCP host). It exposes five tools for context, components, tokens and validation, without filesystem or write tools.

```bash
pnpm ds:test
pnpm ds:validate public/nextstage/examples/ui-health-valid.json
pnpm ds:evidence
```

The browser suite includes the AI Lab in its route, axe and screenshot matrix and exercises validation, edit/correction, keyboard actions, local controls, long content and appearance changes. See [Phase 3C decisions and verification](docs/design-system/phase3c.md) for the schema, adapter scope, evidence methodology and remaining review gates.

## NextStage — Phase 3D

`/design-system/figma` demonstrates a recorded Figma specimen translated to a bounded composition and rendered with the shared registry. The repository remains the source for tokens and component contracts.

```bash
pnpm ds:figma
pnpm ds:figma:check
```

See [Phase 3D interoperability](docs/design-system/phase3d.md) for the Figma mapping, reproducible export, validation evidence and limitations.

The [approved Phase 4 plan](docs/design-system/phase4-plan.md) covers the NextStage personal-project case study, controlled AI agent evaluation, and verification criteria. See the [evidence ledger](docs/design-system/phase4/evidence-ledger.md) and frozen [task protocol](docs/design-system/phase4/protocol.json). The implementation is currently under local review.

### Phase 4 evaluation evidence

The local NextStage case study is available at `/case-studies/nextstage`. The controlled study used 36 counted sessions (18 matched pairs) and a separate four-session pilot. The [sanitized report](public/nextstage/evidence/phase4-evaluation.json) contains observed counts, task-level outcomes, timing, usage and browser verification. The evaluation relies on contract and browser measurements without a separate subjective scoring step.

The original experimental traces are kept in ignored `test-results/nextstage-phase4/`. With those local records available, run:

```sh
pnpm ds:evaluate:report
node scripts/phase4-report.mjs --check
```

Both commands read existing results and perform no new model inference. See the [evidence ledger](docs/design-system/phase4/evidence-ledger.md) for the interpretation, reproducibility and reviewer workflow.
