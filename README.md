# Kenichi Shinagawa Portfolio

English-language portfolio for Vancouver Staff and Principal Frontend Platform, Design Systems Architecture, and AI-Native Developer Experience opportunities.

## Positioning

Kenichi builds frontend platforms, design systems, and AI-native developer workflows that help multi-product teams ship consistent, accessible software faster.

The site leads with established market language - Staff Frontend Platform Engineer, Design Systems and Platform Strategy, and AI-Native Developer Experience - while preserving exact employment titles in the experience content.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Static generation for all public pages
- Local deterministic workflow demo with no external model or company data

## Routes

- `/` - positioning, quantified impact, role fit, selected work, operating model, and experience
- `/case-studies` - selected systems work
- `/case-studies/[slug]` - three statically generated case studies
- `/workflow` - AI-native platform operating model and concept artifact
- `/thinking` - complete short-form notes
- `/about` - career arc, broader leadership, education, and contact
- `/sitemap.xml` and `/robots.txt` - search metadata
- `/opengraph-image` - generated social preview

## Content Architecture

Typed content lives in `src/content`:

- `profile.ts`
- `metrics.ts`
- `case-studies.ts`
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
