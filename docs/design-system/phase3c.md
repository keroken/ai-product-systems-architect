# NextStage — Phase 3C: AI-native composition

## Architecture

The canonical `contracts/composition.json` supplements component usage metadata with executable constraints: root type, approved nodes, exact props, enum options, labels, approved internal destinations, child relationships, bounded text/size/depth/node counts. The compiler checks IDs and variant/size alignment and publishes the contract in the existing manifest.

The shared validator returns actionable paths and codes, and only a successful composition can enter the preview. The renderer selects React components using an explicit switch, constructs input IDs itself, passes only named values and treats strings as React text. It does not use eval, arbitrary HTML, CSS, event handlers, external destinations, or network calls. Buttons only report local demo actions. Links navigate to the allowlisted portfolio routes. It is intentionally narrower than the production component APIs; role, heading order, interaction semantics and visual suitability still require human review.

## Local agent integration

A minimal read-only stdio adapter implements the initialize/initialized, ping, tools/list and tools/call subset of the MCP protocol revision 2025-11-25. No public HTTP endpoint, filesystem access tool, secret, write capability or model inference is exposed. It reads the fixed checked-in manifest relative to its script path. Protocol and method scope:

- https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle
- https://modelcontextprotocol.io/specification/2025-11-25/basic/transports
- https://modelcontextprotocol.io/specification/2025-11-25/server/tools

Configure a local MCP client to launch `node` with the absolute path to `scripts/nextstage-mcp.mjs` in a checkout. The patch authoring environment used Node 24. The dependency-free adapter has been tested locally with Node 26, its subprocess protocol tests, and the real Codex CLI client described below. Interoperability with other clients and protocol methods outside this subset remains unverified.

Tools: list_components, get_component_contract, get_design_context, get_tokens, validate_composition. Use the returned composition contract to create a JSON document, validate, then paste it into /design-system/lab. The application does not execute arbitrary agent output.

## Commands

```bash
pnpm ds:build
pnpm ds:check
pnpm ds:test
pnpm ds:validate public/nextstage/examples/ui-health-valid.json
pnpm ds:mcp
pnpm ds:evidence
```

Invalid CLI input exits 1. The stdio server is intended to be launched by a client, not used as an HTTP service.

## Evidence

`public/nextstage/evidence` includes the assistant-authored initial negative-test draft, corrected JSON and an actual deterministic MCP replay. The assistant read the MCP contract, intentionally seeded a missing label and unsupported variant, observed the validation errors and fixed both. This is evidence of one supervised AI-assisted workflow, not evidence of autonomous model correction, measured productivity, inferential accuracy or a live model endpoint. The public report contains the context hash and request/response trace; it does not contain private company artifacts. Replay verifies correspondence to the current manifest. If a later manifest changes, preserve the historical report and explicitly create a separately dated replay rather than silently rewriting the historical evidence.

### Fresh Codex client evidence

On 2026-12-21, the installed ChatGPT desktop application's Codex CLI (`0.179.0-alpha.5.1`, model `gpt-5.6-sol`) completed a separate read-only, ephemeral session using the NextStage MCP server. The invocation used an absolute Node/script path with a temporary `-c` server override following the [Codex CLI documentation](https://learn.chatgpt.com/docs/developer-commands?surface=cli). Two initial attempts with standalone CLI `0.142.3` failed because its default model was unavailable and the configured model required a newer client. After separate owner approval, the same adapter was registered as the enabled global local stdio server `nextstage` using the stable fnm Node installation path. `codex mcp get nextstage --json` confirmed registration; the configuration remains local to the owner's machine.

The successful session retrieved design context, component discovery and the Button contract, and Tokyo token mappings. Its fictional volunteer roster composition received three validation issues (an unsupported theme key, a node type key, and missing registered component identifier). The second proposal had one issue (missing root props). The third proposal was accepted with seven nodes. A separate deliberately invented component was rejected. All eight completed MCP calls and their parsed response data are preserved in [the dated Codex trace](../../public/nextstage/evidence/codex-run-2026-12-21.json); the [accepted JSON](../../public/nextstage/evidence/codex-final-2026-12-21.json) is available as a lab fixture. Tests verify the historical proposals against the identical manifest and shared validator.

This is a supervised, real client run with two observed correction steps. The historical seeded replay remains distinct. Both tasks use synthetic data, and the public lab uses only the checked-in files, shared validator and renderer. No credentials, employer data, model endpoint, private session transcript or local configuration are included in the public evidence.

## Local verification and remaining release review

Local environment: macOS 27.3 arm64, Node 26.13.0, pnpm 12.21.0, Python 3.12.12, Playwright 1.62.0, Pillow 13.0.0, Chromium 151.0.7922.34 (headless shell). CI continues to pin Node 24 and pnpm 11.25.0 on Ubuntu. The verified manifest SHA-256 is `7b1611c3a71b186352974a37b0bcac500c5d8a43d120420bc21291a9467590d3`; the branch is based on `59cb71510c3c1bb6c4d28bc01b4b589e1c7faaf6`.

- `pnpm ds:build` and `pnpm ds:check` passed (18 roles, 8 component contracts, 114 configured contrast checks). Generated artifacts are current.
- `pnpm ds:test` passed 19 tests, including the original replay, fresh client evidence, rejected raw markup props and unsafe destinations, and all five MCP tool calls. Node reported a module-type warning for TypeScript imports.
- `pnpm ds:validate` accepted the valid 10-node fixture and rejected the invalid seven-node fixture with four issues and exit code 1. `pnpm ds:evidence` reproduced the original two-issue negative test and accepted seven-node corrected artifact.
- `pnpm lint` and `pnpm build` passed. Production static routes and public manifest/evidence responded with HTTP 200. The existing local development server at port 3000 also served the lab.
- The final production browser suite reported **1,088 passed checks**, zero failures, JavaScript errors, axe violations or page-overflow diagnostics. It covered 15 content routes at 320px and 1440px in all three theme identities and two explicit modes, 84 axe checks including rejected/corrected/real Codex lab states, and system mode, persistence, scoped specimens, keyboard focus/action, edit/recovery, and long-text layout checks. The 48 captured screenshots are all `baseline pending`.
- Reviewed representative portfolio, component, pattern and Lab screenshots across the six theme/mode combinations, including the final recorded evidence section, narrow layout and Tokyo dark validation/focus/local-action states. All 36 existing-page screenshots from the first 3C run and final run matched pixel-for-pixel on the same local browser. This local comparison does not establish an Ubuntu CI visual regression baseline.
- Browser report and full screenshots are available locally in ignored `test-results/nextstage-phase3c-final/` (`report.json` and PNGs); its `review/` directory contains selected validation and proposal captures. The first local run is in `test-results/nextstage-phase3c/`. Review of the new Ubuntu CI screenshot artifact is pending owner authorization to push.

## Release and approved visual baselines

- Phase 3C was merged by the owner in [PR #5](https://github.com/keroken/ai-product-systems-architect/pull/5) at `5f9d3974a8cd4f342e3f436c02d36bd2feaf939d`. The [production deployment](https://vercel.com/kenichish/ai-product-systems-architect/G7SnruxpsGzjz3NLbeaZEnVzqmaa) succeeded, and the production manifest and accepted Codex JSON matched the checked-in files by SHA-256.
- The [reviewed PR CI run](https://github.com/keroken/ai-product-systems-architect/actions/runs/50706093769) produced artifact `17398456873`. The owner explicitly approved all 48 screenshots as the initial baselines; the original PNGs are included in `tests/visual-baselines/`.
- The [merged-main CI run](https://github.com/keroken/ai-product-systems-architect/actions/runs/50708098725) passed 1,088 checks, with zero errors or axe violations. An offline comparison using the existing pixel threshold compared its 48 PNGs against the approved PR images. All 48 matched pixel-for-pixel. The baseline follow-up branch still requires its own CI run to exercise the comparator within the workflow.

Full screen-reader testing remains outstanding. Phase 3D Figma interoperability is the next milestone.
