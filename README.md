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

- `/` - positioning, quantified impact, role fit, selected work, operating model, and experience
- `/case-studies` - selected systems work
- `/case-studies/[slug]` - four statically generated case studies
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
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Quality checks:

```bash
pnpm lint
pnpm build
```

## Release Checklist

1. Review all public metrics against the content source ledger.
2. Run lint and production build.
3. Check desktop and mobile layouts, navigation, links, and the workflow interaction.
4. Push the approved source to the existing GitHub repository.
5. Verify the deployment at `https://kenichishinagawa.com`.

## NextStage — Phase 3A

The portfolio now consumes an original token-driven foundation. Vancouver is the default brand theme and follows the system light/dark preference. Gallery previews can override appearance locally; At the Phase 3A milestone, a global preference switch and alternate brand themes were future work (implemented in 3B below).

- `/design-system` — architecture and live specimen
- `/design-system/foundations` — palette, theme preview, semantic mappings and scales
- `/design-system/components` — seven shared React primitives with contracts and examples
- `/nextstage/manifest.json` — generated machine-readable design context

Run `pnpm ds:build` after editing token or component contract JSON. Commit the generated CSS, TypeScript contract constants and static JSON together. `pnpm ds:check` validates references, example variants and sizes, selected contrast pairs and generated artifact freshness. Build runs this check through prebuild. Human review remains necessary for semantic behavior and accessibility.

See `docs/design-system/phase3a.md` for boundaries and migration notes.

## NextStage — Phase 3B

Vancouver remains the default, with Editorial and Tokyo as alternate identities. The header Appearance menu persists theme and appearance mode separately; gallery previews have their own scoped controls. Patterns reuse live portfolio compositions. Quality exposes the generated manifest's contrast checks and their limitations.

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
