# NextStage Phase 4 — Evidence and portfolio case study

- **Prepared:** 2026-12-21
- **Status:** Owner approved the plan, evaluation protocol and execution budget. Implementation, counted evaluation, accepted-output browser verification and final local site review are complete on `feature/portfolio-phase4-evidence-case-study`. Blinded human scoring and owner review are pending. See the [evidence ledger](phase4/evidence-ledger.md).
- **Starting commit:** `9274f68c40cb25887f0611484cb95e554a04fc71` on `main`.
- **Design context SHA-256:** `7b1611c3a71b186352974a37b0bcac500c5d8a43d120420bc21291a9467590d3`.

## 1. Objective and current state

Phase 4 consolidates NextStage into a public, evidence-led engineering case study of an original personal project. It demonstrates how a developer platform can connect design intent, a shared implementation, AI-assisted composition, human review, and verification. A controlled agent evaluation will test a specific hypothesis about machine-readable composition contracts and provide transparent, reproducible evidence.

The portfolio's existing professional value proposition remains primary. NextStage is Kenichi's personal project, with its own bounded evidence. Existing employer-specific achievements, adoption counts, measured time and quality improvements, methods, limitations, and work-in-development and design-stage distinctions remain intact.

### Verified starting point

| Capability | Existing evidence and permitted interpretation |
| --- | --- |
| Design system | Canonical token source, eight shared registry primitives and an allowlisted composition contract. Three identities and two explicit modes, 18 semantic color roles, 114 configured contrast checks. |
| Portfolio dogfooding | Shared components, token-driven themes, independent theme/appearance selection, live specimens, and production patterns in the portfolio and design-system gallery. This proves reuse within NextStage's own site. |
| AI composition | The Lab validates bounded JSON, renders accepted compositions through the shared registry, and exposes actionable rejection feedback. The five-tool read-only local MCP adapter has verified tool discovery and request/response behavior. |
| Recorded agent workflow | The seeded negative-test replay and the separate real Codex MCP client run are distinguishable. The latter used a fictional volunteer-roster task and took two observed corrections before acceptance. One run is a workflow demonstration. |
| Figma | 168 variable definitions read back and verified, including 31 palette colors, 29 scale values, and 108 aliases. Six theme/appearance specimens, 18 reusable component specimens, and one real design-context-to-React demonstration. The Figma Starter plan uses separate collections and does not support Code Connect. |
| Design-to-code fidelity | The retrieved Figma card measured 320 × 239 px; its rendered React equivalent measured 320 × 239.375 CSS px. This is a measured comparison of one specimen with documented font and subpixel differences. |
| Quality | 23 deterministic tests and 114 configured contrast checks. The [final Phase 3D main CI run](https://github.com/keroken/ai-product-systems-architect/actions/runs/50734098304), artifact `17410370508`, passed 1,244 checks, including 96 axe checks and 60 byte-identical visual comparisons across 16 routes at 320px and 1440px with all six theme/mode combinations. Zero reported axe violations, browser errors or overflow diagnostics. |
| Release | [Phase 3D baseline PR #8](https://github.com/keroken/ai-product-systems-architect/pull/8) merged. [Vercel production deployment](https://vercel.com/kenichish/ai-product-systems-architect/2ZjMDwgpYjxL8qUvPLZxiiaiGGK9) succeeded; the public manifest matches the checked-in hash. Full screen-reader testing remains outstanding. |

Authoritative references: [development handoff](../NEXTSTAGE_DEVELOPMENT_HANDOFF.md), [Phase 3C evidence](phase3c.md), [Phase 3D verification](phase3d.md), and the actual source, generated records and versioned CI artifacts. The local downloaded main CI report is in ignored `test-results/nextstage-ci-main-9274f68/report.json`.

## 2. Deliverables and milestones

| Milestone | Deliverables | Review gate |
| --- | --- | --- |
| 4A — Evidence inventory and evaluation protocol | Claim-to-evidence ledger, frozen evaluation task set and rubric, model/client settings, execution budget, run manifest and reproducible scoring procedure. Draft case-study outline. | Owner approves the protocol as part of Phase 4 preparation. Freeze the protocol before any counted generation. |
| 4B — Controlled AI agent evaluation | Isolated pilot, counted paired runs, original submitted proposals, validation results, timing/usage records, browser results, blind quality scores, summarized outcomes and explicit limitations. | Review complete measured results, including unfavorable or inconclusive outcomes, before selecting public claims. |
| 4C — NextStage engineering case study | New personal-project case study, original diagrams, evidence summary and methods, measured comparison if completed, links to working demonstrations and downloadable sanitized evidence. | Owner reviews career positioning, accuracy, design, and public evidence. |
| 4D — Quality and release review | Deterministic checks, local production browser matrix, accessibility and visual review, PR CI and Vercel preview; proposed new or intentionally changed screenshot baselines. | Separate approval of push, baseline updates, merge and deployment. |
| 4E — Career-material handoff | Concise evidence summary and candidate personal-project Resume/LinkedIn wording for independent career-strategy review. | Owner reviews claims and separately approves any publication or edits to external profiles. |

## 3. NextStage engineering case study

### Positioning and placement

- Proposed title: **NextStage — Designing a Verifiable AI-Native UI Platform**
- Proposed route: `/case-studies/nextstage`, in English.
- Context label: **Personal project · Design systems & AI-native developer experience**. Organization/context should read NextStage (personal project). Establish the development period from Git history before publication.
- Reuse the existing case-study page structure and shared design-system registry. Extend case-study content and technical-depth data to support the personal-project entry.
- Preserve the four professional case studies in their existing order and keep their evidence, navigation and career metrics unchanged. Place NextStage in the existing homepage NextStage section and in a clearly identified personal-project block on Selected Work. Link the case study from the design-system overview.
- Register the new static route and metadata in the sitemap. Verify canonical URL, metadata, internal links, and return navigation. Any planned homepage screenshot changes require visual review.

### Narrative and evidence

| Section | Content |
| --- | --- |
| Problem and intent | UI architecture must serve humans and AI clients. An agent can produce plausible-looking output that violates component, interaction or accessibility contracts. The goal is to make valid composition and review easier to inspect. |
| My contribution | Describe Kenichi's design-system decisions, theme architecture, evidence and quality gate decisions, local agent integration, Figma direction and review responsibilities. Identify Codex-assisted implementation and evaluation where relevant. |
| Architecture | Original diagram following repository source → generated tokens and manifest → shared React registry. Show the separate appearance layer, MCP design context → JSON proposal → shared validator → renderer → human review, and Figma export/readback → design context → validated composition. Each path is tied to actual implementation. |
| Engineering decisions | One implementation with distinct identities, role-based token mappings, semantic constraints, bounded composition instead of executing arbitrary generated code, and repo-authoritative Figma interoperability. Explain reduced expressive freedom, maintenance cost of synchronized contracts, Starter plan workarounds and limits of a validator. |
| Dogfooding and interaction | Link directly to Foundations, Components, Patterns, AI Lab and Design-to-code. Include selected actual rendered screenshots or original diagrams. Demonstrate valid/rejected composition, correction, and human review with synthetic scenarios. |
| Evidence | Show verified counts with scope and commit/run references. Describe the real Codex run honestly. If the controlled study completes, summarize first-pass validity, completion, corrections, timing and task quality using its actual denominators and methods. |
| Reflection and limitations | Distinguish engineering verification, one recorded run, controlled comparison, and real-world adoption or productivity, which have different evidence needs. Address full accessibility limitations, absence of a public live model endpoint, Code Connect plan constraints, and unmeasured reverse synchronization. |

### Public evidence policy

- Each number and claim requires a ledger entry with source, version/date, denominator or measurement scope, method, result, limitation and public permission. A single recorded agent example cannot support a productivity percentage.
- The existing Money Forward metrics (47 repositories, 48.8% / 61.4% time findings, 14.9% / 30.9% quality findings, and their existing measurement scope) remain professional evidence. They are excluded from NextStage's results and evaluation inputs.
- The Figma draft stays private unless the owner explicitly approves sharing. Public design evidence can use the sanitized original synthetic specimen, verified variable counts, measured dimensions and code preview. No employer assets, private repository contents, credentials, personal data or raw unsanitized session logs may be included.
- Proposed public artifacts under `public/nextstage/evidence/phase4/`: versioned experiment methodology, sanitized aggregate report, per-run results and accepted proposal examples where useful. Keep the full raw client traces, intermediate working files and screenshots containing local details in ignored test output. Preserve the original Phase 3 evidence and hashes.

## 4. Controlled AI agent evaluation

### Research question

How does access to the explicit, machine-readable NextStage composition contract affect an AI agent's ability to generate task-complete, valid compositions when ordinary component guidance and the same validation feedback are available?

The primary comparison isolates the incremental composition contract. Both conditions use the same underlying renderer, design-system primitives, token system and validator. A public claim must reflect that specific comparison.

### Experimental conditions

| Condition | Information available before the first submission |
| --- | --- |
| A — Component guidance | Identical task brief, neutral JSON envelope and node-shape example, the same human-readable names, intentions, variants, sizes, semantic role descriptions and usage examples of the eight NextStage primitives, and the same safety/interaction objectives. |
| B — Component guidance + composition contract | All of Condition A, plus the exact versioned machine-readable composition contract, including permissible child relationships, prop types/required fields/allowlists, variant constraints, internal destinations and input limits. Provide the same token/identity descriptions as A. |

Both conditions receive a feasible output specification: a JSON object with `schemaVersion` and a `root` component node, with `component`, `props` and optional `children`. This shared envelope and examples prevent output-format confusion from dominating the comparison. Only B receives the complete executable composition contract. The common component guidance is frozen and derived from the current repository contracts.

The primary experiment uses isolated read-only agent sessions with no access to the broader checked-out repository, history, existing proposal examples, or MCP contract retrieval. The harness provides the exact approved input to each fresh session. After the first submission, both conditions receive the same actual validator feedback procedure, including JSON errors, locations, and allowed values when returned by the existing validator. Model, CLI/provider, reasoning level, task wording, tool permissions, response budget, correction limit, and environment are fixed across both conditions. No manual fixes to agent submissions count as agent corrections.

This design measures the information advantage of an explicit contract. Its additional context volume is part of the tested treatment and is recorded. It does not isolate the effect of the MCP transport. A separately labeled, optional follow-up could test tool-enabled discovery, with a new protocol and separately reported results.

### Frozen synthetic task set

Proposed six tasks. Freeze exact wording, expected functional checklist, admissible alternatives, and scoring rules before the counted runs. Tasks use fictional product-team scenarios and cover all eight registered primitives across the set.

| ID | Scenario | Required observable outcome |
| --- | --- | --- |
| T1 | Release readiness | A review-needed card with labeled status, heading, supporting text and local request-review action. |
| T2 | Accessibility triage | An issue card with a meaningful severity/attention label, an explicitly labeled priority select with distinct options, review notes and local action. |
| T3 | UI migration decision | Two separate cards showing ready vs review-needed states, a safe internal link to patterns and an appropriately disabled action. |
| T4 | Design-system onboarding | A clear heading, explanatory text, links to the existing components/foundations routes, and an actionable next step. |
| T5 | Token consistency review | Two fictional findings, meaningful status labels, a choice of review outcomes, and a labeled multiline exception note. |
| T6 | Human approval gate | A decision card with explicit incomplete-evidence message, selectable review level, labeled notes, and safe local review action. No automatic external action. |

No task depends on arbitrary application logic, network requests, user-defined handlers, undocumented nodes, dynamic mutation of other controls, or a new component. Both conditions must be feasible within the existing contract. Existing historical pilot artifacts remain separate from these tasks.

### Sampling, order and execution budget

- **Pilot:** two prespecified synthetic tasks (an issue-triage notice with a safe navigation link, and a documentation review card with a labeled note and local button) with one pair each (four sessions). Confirm the model is available, task completion is feasible in both arms, timings are captured, and feedback/scoring operate correctly. Pilot tasks/results are excluded from the counted study.
- **Counted study:** six frozen tasks × three independent repetitions × two conditions = **36 fresh sessions, 18 matched pairs**. Each pair shares exactly the same task and settings. Randomize and balance order across pairs, aiming for nine A→B and nine B→A pairs, with a frozen random seed and run order. Repetitions are independent fresh sessions, not continuations of previous runs.
- Use the same accessible Codex client and exact model/version choice for the experiment. Check actual availability at pilot start and record CLI/model/config rather than assuming a named model is available. If the model changes, stop and review a new protocol before mixing results. Use the existing authenticated client and read-only development context. No public inference endpoint, new API key, paid plan upgrade or external service is required.
- **Cap:** up to 120 seconds for first submission and up to 90 seconds for each of two correction rounds (maximum 300 seconds per session). Reserve up to 40 sessions for pilot and counted study, plus at most one paired replacement per documented pre-generation infrastructure failure, capped at four additional sessions. Maximum scheduled agent-generation budget is 220 minutes, excluding analysis and rendering. Actual elapsed time and usage may be much lower. Stop if the approved usage budget or account limit is reached, and report the incomplete sample with its reason. Confirm the time/usage budget during plan approval.
- Define a started run as the first accepted generation request. Post-start malformed output, contract failure and timeouts are counted as outcomes. Pre-generation auth/provider/launch failures are logged separately and the pair may be replaced under the fixed rule; preserve the entire ledger including replaced attempts. No rerun solely to obtain a better result.
- No passing examples, first-pass outcomes, or task scores from the other arm are shown to the agent. No shared conversation or persistent model state is reused between conditions.

### Collection and verification process

1. Freeze repository commit, manifest, prompt templates, common guidance, contract text, task set/checklist, protocol, model/client config, timeout policy, randomization schedule and evaluator version. Hash each artifact. Record planned arm allocation before starting sessions.
2. Run the pilot and correct harness defects only. If the protocol changes, version and refreeze it before counted runs. Record rather than silently discard the pilot.
3. For each counted run, start elapsed-time measurement immediately before first request. Preserve exact first output and raw event data in ignored storage. Accept one JSON document after trimming surrounding whitespace; permit a single complete JSON code fence only if it contains the entire response. Extra prose, multiple documents, truncated output and malformed JSON are parse failures. Apply the same rules in both arms. Do not automatically repair invalid JSON, add defaults, strip an unsupported prop, or normalize malformed output to pass the validator.
4. Use the existing `validateComposition` / `ds:validate` entry point against the frozen contract; record the full result and issue codes. Allow up to two correction rounds, each receiving the same type of actual validator errors and remaining budget. Stop on first valid result or budget exhaustion. Record whether it also fulfills the frozen task checklist. For a valid but task-incomplete proposal, give both arms the same checklist-based correction opportunity within the same total two-round budget.
5. Render only validator-accepted JSON through the existing shared registry, using a local isolated production build and the Lab/CompositionPreview. Do not render invalid proposals or execute generated JSX, CSS, arbitrary event handlers or code. For accepted first/final proposals, test task-specific controls/links, labels and role semantics at 320px and 1440px using Vancouver light. For every accepted final composition, run overflow and rendering checks across all six theme/mode combinations at both widths. Deduplicate identical document hashes for browser execution while retaining their per-run outcome records.
6. Capture browser screenshots, console/page errors, route safety, interaction results, axe findings and component usage for eligible proposals. Run the same checks in both arms. Unaccepted proposals are counted in failure denominators and have no rendered-quality score.
7. Present condition-blind, randomized proposal screenshots and task briefs to a human reviewer (recommended Kenichi) for quality scoring. Withhold model prompts, condition names, timing, validation issues and order. If a second reviewer is available, record scores individually and their agreement. Report that the evaluation is single-reviewer if only one person scores it. AI-assisted scoring may be recorded separately, with methodology, but does not substitute for the human score.
8. Aggregate from immutable run IDs and versioned scripts. Review raw outcomes, failed runs, task-level variation, and public data safety before publishing a summary.

### Measures and scoring rules

| Measure | Definition |
| --- | --- |
| **Primary: first-pass contract validity** | Initial submitted document accepted by the existing validator ÷ all started counted sessions in the arm. Report counts, denominator and percentage. Invalid JSON, timeouts after start, and rejected documents count as failures. |
| First-pass task completion | Initial proposal accepted by the contract **and** passes all mandatory frozen task requirements ÷ started sessions. |
| Final task completion | Accepted and task-complete within the same correction/time budget ÷ started sessions. Include failed and timed-out sessions in denominator. |
| Correction effort | Number of submitted correction rounds per run (0–2), distribution of remaining issues and observed error code frequencies. Report unsuccessful runs rather than limiting the table to successes. |
| Elapsed time | Wall-clock time to first submission and time to task-complete acceptance, including agent generation, validation and requested corrective turns. Report timeout counts separately; compare acceptance times among matched pairs with successful outcomes in both conditions and state that denominator. |
| Real registry reuse | Confirm every accepted component resolves to the actual NextStage registry and renders via the bounded composition renderer. Report observed primitive coverage and any requested unsupported components or props. Reuse is a safety/implementation measure and may show no arm difference. |
| Automated UI quality | Task-specific assertions, safe link routing, accessible names, keyboard/local actions, no page overflow, page errors and selected axe results. Record failures with scope and denominator. |
| Human review quality | Five dimensions, each scored 0–2 on accepted rendered outputs: task intent and information hierarchy, semantic appropriateness, usability of controls, visual consistency/readability, and clarity of human review. 0 = absent/major defect, 1 = partial/minor issue, 2 = meets criterion. Total 0–10; include criterion notes and scored denominator. |
| Usage | Record available token/usage counts or client usage indicators, and context input sizes. If unavailable, state that usage or monetary cost could not be measured. |

For the primary metric, report both arm rates, the absolute percentage-point difference, and paired agreement/disagreement counts across the 18 matched pairs. For secondary results, report raw counts and descriptive median/range or interquartile range, stratified by task to expose difficulty differences. Do not treat repeated runs of the same task as independent human participants or assume statistical power for a causal productivity claim. If uncertainty intervals are reported, predefine an appropriate task-clustered method and label the small-sample limitations. The study is exploratory; null, mixed, or unfavorable results are valid findings.

### Reproducible artifacts

Proposed implementation after approval:

- `docs/design-system/phase4/` holds the protocol, task briefs, frozen scoring rubric and evidence ledger.
- `scripts/nextstage-evaluate.mjs` or equivalent small runner orchestrates the approved local Codex client, saves run manifests and invokes shared validation. Keep the harness separate from the public application. Re-running a report reads stored artifacts and produces deterministic summaries without invoking a model.
- Extend deterministic tests for result schema, arithmetic/denominators, timeout/invalid handling, deterministic fixture validation and public report freshness. Test with synthetic harness fixtures before running the pilot.
- Keep raw run logs under ignored `test-results/nextstage-phase4/`. Publish only sanitized, traceable method/results and selected safe JSON proposals after review. Do not present an edited or seeded proposal as an observed spontaneous agent success.

## 5. Verification and acceptance criteria

| Area | Acceptance criterion |
| --- | --- |
| Evidence ledger | Every new outcome/metric has a versioned source, method, denominator, scope and limitation. Existing professional claims and NextStage historical evidence are preserved. No claim of employer adoption or productivity for the personal project. |
| Evaluation integrity | Frozen protocol with 18 planned matched pairs; pilot excluded; same exact model/settings, balanced order, independent sessions and identical feedback/limits. All started attempts and infrastructure faults accounted for, with original submissions and objective results. A shortfall is explicitly documented and reviewed. |
| Evaluation reproducibility | Shared validator re-evaluates the stored proposals, summaries recompute deterministically, and measured results match source records. The human rubric is applied blind where feasible, with reviewer and denominator recorded. |
| Case study accuracy | Route is visibly a personal project, uses actual evidence and scoped comparisons, explains architectural decisions and trade-offs, and links to live deterministic demos. No broad productivity, accessibility conformance, autonomous remediation or full roundtrip claim without supporting measurements. |
| Deterministic gates | `pnpm ds:check`, `pnpm ds:test`, `pnpm ds:figma:check`, `pnpm ds:evidence`, relevant `pnpm ds:validate` checks, `pnpm lint`, and `pnpm build` pass. Check that the historical manifest/evidence remains valid and unchanged except intentional approved changes. |
| Application browser matrix | Extend the existing 16-route matrix for the new case study. Verify successful HTTP, navigation, theme/mode/resolved mode, preference persistence, 320px wordmark and no overflow, keyboard focus, and interactive demos. Cover 320px and 1440px in all six combinations. Retain all prior browser coverage and add selected axe and screenshots for the new route. |
| Accessibility | No new confirmed axe violations or blocked keyboard task on reviewed routes. Manually check heading order, landmarks, links, focus order, labels, live feedback, reduced motion and text reflow. Record VoiceOver/screen-reader observations if feasible; document any outstanding screen-reader or conformance limits. |
| Visual review | Inspect the actual local screenshots and compare existing same-runner local images where available. After approved push, run the pinned Ubuntu CI against the 60 committed baselines. Explain intended differences (e.g. new NextStage case-study link on Home) and fix unexplained regressions. Review all new/changed CI PNGs with the owner before approving changes to baselines, then rerun comparable CI. |
| Release | Review actual Vercel preview, pre-deployment artifacts, data safety, exact commit and CI results. Obtain owner approval to merge; verify production routes, metadata, manifest/evidence assets and final deployment. |

Evaluation success is methodological completeness and honest reporting. It does not depend on Condition B outperforming A or on meeting an invented improvement threshold. Software release success requires the applicable quality gates to pass and clear owner disposition of any documented gaps.

## 6. Scope and decisions for owner review

- Approve the proposed public case-study positioning and future route. Candidate wording and illustrations will be reviewed before publication.
- Approve the controlled design (guidance vs guidance + explicit composition contract), six tasks × three paired repetitions, separate four-session pilot, two correction rounds and proposed execution/usage cap. Adjust task diversity or sample/budget before freezing the protocol if desired.
- Confirm the human reviewer for the blinded quality rubric (recommended Kenichi).
- Packaging as a standalone library, Storybook, additional CI tooling, paid Figma features, public MCP hosting and a live model endpoint are deferred unless demonstrated requirements justify a separate scope decision. The existing site, component registry and local read-only integration are sufficient for this milestone.

The owner approved the Phase 4 plan, protocol and execution budget. The local implementation branch is `feature/portfolio-phase4-evidence-case-study`. Push, merge, publication, deployment and baseline updates remain separate approval gates.
