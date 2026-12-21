# NextStage Phase 4 evidence ledger

NextStage is Kenichi Shinagawa's original personal project. All experimental tasks describe fictional product teams and use synthetic data. Career case studies retain their existing professional evidence and scope.

| Claim | Versioned source and method | Scope and limitation |
| --- | --- | --- |
| Eight registered primitives | `src/design-system/contracts/components.json`, `src/design-system/contracts/composition.json`, shared `src/design-system/components.tsx`, generated `public/nextstage/manifest.json` | One shared implementation used in the portfolio, gallery and Lab. Verified by contract checks and browser rendering. |
| Six appearances, 18 semantic color roles, 114 configured passing contrast pairs | `src/design-system/tokens/source.json`, `pnpm ds:check`, Phase 3D browser matrix | Three themes × two modes. Contrast pair tests and selected axe checks cover specified scope. |
| Read-only MCP adapter | `scripts/nextstage-mcp.mjs`, `tests/composition.test.mjs`, [Phase 3C verification](../phase3c.md) | Five local tools. Real Codex client workflow separately recorded from seeded replay; two observed corrections on one synthetic volunteer-roster task. |
| Figma: 168 variable definitions, 108 aliases, six specimens, 18 reusable component specimens | [Phase 3D verification](../phase3d.md), `docs/design-system/phase3d/figma-variables.json`, `pnpm ds:figma:check` | Repository export and Figma readback. Starter collections; Code Connect not used. |
| One design-context-to-code example | `public/nextstage/evidence/`, Design-to-code route, [Phase 3D verification](../phase3d.md) | Retrieved 320 × 239 px Figma card, rendered 320 × 239.375 CSS px. One specimen, observed font/subpixel variation. |
| 1,244 passing checks, 96 axe checks, 60 byte-identical screenshot comparisons | [Phase 3D main CI run](https://github.com/keroken/ai-product-systems-architect/actions/runs/50734098304), artifact 17410370508, commit `9274f68` | 16 routes across 320px and 1440px, six appearance combinations. No reported errors, overflow or selected axe violations. Full screen-reader testing outstanding. |
| Controlled composition evaluation | [Protocol](protocol.json), `scripts/nextstage-evaluate.mjs`, `scripts/phase4-report.mjs`, local ignored original run ledger | Paired descriptive evaluation of one Codex client/model against six synthetic tasks. Guidance vs guidance plus contract. Pilot excluded. |
| Proposed public NextStage study | `src/content/case-studies.ts`, `src/components/NextStageEvidence.tsx` | User review required before publication. Human quality review is a separate gate. |

## Evaluation reproducibility

Run `pnpm ds:test` for deterministic evaluator checks. Original output and JSONL events remain in ignored `test-results/nextstage-phase4/`. The recorded CLI version, arguments, manifest digest, prompt digests and balanced schedule are frozen in `frozen.json`. The pilot used four fresh clients and the counted experiment uses a fresh isolated client for each initial request. A correction starts a new ephemeral client invocation with the same original prompt and full prior submissions and objective feedback. This is treated as one logical trial, with at most two correction rounds. No model context from the other arm is passed in. The correction mechanism is identical for both arms.

A separate offline report script revalidates every stored round using the actual contract and checks stored task completion. It records sanitized counts, timing, usage, issue codes, hashes, and the frozen task definitions. Recompute with `node scripts/phase4-report.mjs`; once collected and reviewed, `--write` generates the public report and `--check` verifies byte-for-byte freshness given the local ledger and browser report. No inference takes place in the report step.

`tests/evaluation_browser.py` uses the actual production Lab with validator-accepted proposals only. It checks unique accepted first/final documents in Vancouver light at both widths and final documents across all theme/mode/width combinations. Interactions use native keyboard actions and verify safe destinations, named controls, values, semantic text, appearance, overflow and selected axe findings. The review pack generated in the ignored review directory contains randomly ordered IDs, the synthetic task brief and neutral screenshot filenames. The mapping is a separate file. Human scores require the owner or another human reviewer.

## Career-material handoff (draft)

Potential personal-project resume entry after review:

> NextStage — Original AI-native design-system project. Designed a repository-authoritative token and component architecture for a themeable React portfolio, bounded AI composition with validation and human review, a read-only MCP context adapter, and verified Figma interoperability. Established automated contract, responsive layout, interaction, accessibility and visual regression checks.

Potential LinkedIn project summary:

> I built NextStage to explore how designers, developers and AI agents can share explicit UI contracts. The personal project connects semantic tokens, React primitives, an interactive JSON composition lab, local read-only MCP context, and Figma verification. The work is supported by scoped verification evidence and synthetic scenarios.

Candidate additional quantitative wording (pending owner review):

> In a controlled 36-session, six-task synthetic study, explicit composition context increased observed first-pass validator acceptance from 0/18 to 9/18 in one Codex model/client configuration. Both conditions completed 18/18 tasks after bounded corrections.

No employer metrics are attributed to NextStage.

## Observed controlled evaluation results

The frozen pilot ran four sessions (two tasks, both conditions). All four completed. The guidance-only pilot runs each required a correction; both contract-guided pilot runs were first-pass valid. Pilot data is excluded from the counted outcomes.

The counted study completed all 36 scheduled sessions across 18 matched pairs, with no replacements, pre-generation failures, recorded tool events or timeouts. The observed client was Codex CLI 0.179.0-alpha.5.1, model `gpt-5.6-sol`, low reasoning effort. The manifest digest matched the approved starting commit. Model service internals and exact serving snapshot were not independently observable. The schedule balanced 9 A→B and 9 B→A pairs overall; order was randomized across tasks, with some task-level imbalance.

| Metric | A: component guidance | B: guidance + explicit contract |
| --- | ---: | ---: |
| Started counted sessions | 18 | 18 |
| First-pass contract validity | 0/18 (0%) | 9/18 (50%) |
| First-pass task completion | 0/18 | 9/18 |
| Final task completion | 18/18 | 18/18 |
| Correction rounds 0 / 1 / 2 | 0 / 16 / 2 | 9 / 9 / 0 |
| Median first request wall time (range) | 7.45 s (6.10–9.06) | 7.30 s (6.61–9.12) |
| Median summed request wall time to completion (range) | 15.07 s (12.19–24.60) | 11.63 s (6.61–16.38) |
| Requests, including corrections | 38 | 27 |
| Client-reported input tokens | 410,134 | 298,268 |
| Client-reported output tokens | 6,770 | 4,844 |
| Registered primitive coverage in accepted proposals | 8/8 | 8/8 |

Both arms succeeded eventually in all 18 matched pairs. In nine pairs, B alone passed initially; both failed initially in nine pairs. Neither pair category had A alone valid or both valid. The observed first-pass difference is +50 percentage points. The final completion difference is zero. The timing comparison uses the 18 pairs with complete outcomes in both arms; durations sum the actual request wall times, including response handling, and exclude between-request scoring/harness overhead. Client token counts include the client context and corrections; monetary cost was not measured.

| Task | A first-pass valid | B first-pass valid | A / B final complete |
| --- | ---: | ---: | ---: |
| T1 Release readiness | 0/3 | 3/3 | 3/3 · 3/3 |
| T2 Accessibility triage | 0/3 | 0/3 | 3/3 · 3/3 |
| T3 UI migration decision | 0/3 | 3/3 | 3/3 · 3/3 |
| T4 Design-system onboarding | 0/3 | 3/3 | 3/3 · 3/3 |
| T5 Token consistency review | 0/3 | 0/3 | 3/3 · 3/3 |
| T6 Human approval gate | 0/3 | 0/3 | 3/3 · 3/3 |

The nine B first-pass failures occurred on every select-containing task. The actual submissions encoded options as objects with value/label keys, while the validator requires an array of distinct non-empty text strings. The contract names the rule type `options` but leaves its encoding implicit. The validator feedback resolved all nine. The A failures included unsupported headings, root components, props, missing required text, options encoding and two malformed JSON responses. This exposes an opportunity to specify the option representation explicitly and align human-readable examples with allowed composition props. Those improvements need a separate contract revision and fresh experiment to preserve the frozen study.

The 40 pilot and counted sessions used 71 generation requests, totaling 527.38 seconds of recorded request time (about 8.8 minutes), within the 220-minute maximum. The pilot and counted rounds reported 773,054 input tokens and 12,314 output tokens in total. All first submissions and corrections were preserved in the ignored original run ledger and individual JSONL traces. The deterministic evaluator's fixture tests were added after pilot execution and before counted completion; they confirmed all eight task checklists were feasible and the scoring rules behaved as specified.

The results are exploratory, with repeated synthetic tasks and one named model/client configuration. They quantify first-pass contract validity and correction effort in the specific study. Human usability and visual-quality scores await a separate blinded review.

## Accepted composition browser verification

The local Playwright production Lab run rendered 16 distinct accepted first/final document hashes (all were also accepted final hashes), with 36 counted final proposals mapped to those hashes. Each distinct document was verified at 320px and 1440px in Vancouver light, then all six theme/mode combinations at both widths. Results: 192 preview screenshots, 1,056 passing assertions, 32 selected axe checks, zero recorded axe violations, browser errors or overflow failures. The browser assertions include actual registry-rendered headings, statuses, accessible native inputs, safe destinations, keyboard focus and local button actions. The two arms each covered all eight registered primitives among accepted outputs. A counted proposal's duplicated document retains its run reference while browser rendering is deduplicated.

The sanitized [machine-readable evidence](../../../public/nextstage/evidence/phase4-evaluation.json) preserves the protocol digest, prompt digests, frozen order, counts, per-run issue codes, timing, usage, submission hashes, browser totals and two selected successful T1 proposals (one per arm). Original submission formatting and output traces stay in ignored storage. Exact original text is identified by SHA-256. All selected proposal content is fictional.

The blinded HTML review pack is saved in ignored `test-results/nextstage-phase4/review/index.html` with 36 randomized final proposals and neutral screenshot filenames. The key is separately stored in `review-key.json`. A human reviewer can download the rubric scores as JSON. Store the scores in ignored `human-scores.json` as `{"reviewer":"Reviewer name","scores":{...downloaded scores...}}` and re-run the report to validate and aggregate them. Scores are pending owner review.

## Final local site verification

Verified against the local production build on macOS arm64, Node 26.13.0, pnpm 12.21.0, Playwright 1.62.0 Chromium headless, Pillow 13.0.0, starting from commit `9274f68`. The source and generated manifest retain SHA-256 `7b1611c3a71b186352974a37b0bcac500c5d8a43d120420bc21291a9467590d3`.

- `pnpm ds:check`: 18 semantic roles, eight component contracts and 114 passing configured contrast pairs; generated artifacts current.
- `pnpm ds:test`: 30 passing tests, including seven evaluator/report tests. All original stored round results were recomputed against the frozen validator/checklist and the sanitized report passed the offline freshness check.
- `pnpm ds:figma:check`: zero variable readback differences. `pnpm ds:evidence`: historical replay verified. Both selected public proposal JSON documents passed `pnpm ds:validate`. Lint and production build passed.
- Site browser matrix: 17 routes × six appearances × two viewport widths, 1,436 assertions, 1,430 passed. Every one of the 1,376 non-visual assertions passed. This includes 108 selected axe checks, zero reported axe violations, browser errors or overflow diagnostics, and the new route's heading order, canonical and Open Graph metadata, evidence download link, keyboard jump and mobile table-header fit. The sitemap contains the new route and the served manifest and report matched their repository bytes.
- Visual review: 72 captured PNGs. All 48 previously captured non-home same-runner screenshots are byte-identical. Six existing desktop home images differ only in the added case-study link, with changed-pixel ratios of roughly 0.017–0.018%, within the existing 0.2% tolerance. Six existing 320px home images gained 56px in height because the new link wraps onto a second row. The suite exits with six expected size mismatches. The 12 new case-study captures are pending baselines. The 320px comparison table initially exhibited cramped headings; short A/B labels with an explanatory legend resolved the overlap and the repeated full matrix verified the fix. Reviewed captured case study and home link screenshots across all themes, appearances and widths. No committed baselines have been changed.
- Local browser artifacts: ignored `test-results/nextstage-phase4/site-reviewed/report.json` and `review.html` (full-resolution new case-study and before/after home images). The original Phase 3D Ubuntu baselines remain for the pinned CI runner, which must run after owner-approved push. Full screen-reader testing remains outstanding.
- The four professional case-study entries were byte-identical to their starting content. The original manifest, composition validator, historical findings and 60 committed visual baselines remain intact.

The implementation and automated evaluation are ready for local owner review. Blind human scoring, CI and Vercel preview, explicit approval of the 12 new and 12 changed screenshots, merge, and deployment remain review gates.
