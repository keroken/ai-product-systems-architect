# NextStage Phase 3D — Figma interoperability

## Repository authority

The canonical repository token source and generated manifest remain authoritative. The owner approved the dedicated [NextStage — Design System](https://www.figma.com/design/ibTBhMXWENrNIUZtypXthQ?node-id=3-4) file in the UI Workshop workspace, created as an editable draft. Local and Figma component names identify the shared primitives. The original palettes remain intact.

The Figma Starter plan supports one mode per variable collection, so the integration represents the six theme/appearance combinations in six independent semantic collections. This keeps the palette definitions centralized and makes all role mappings usable without a plan upgrade. The code site's appearance controls still switch the same React components at runtime.

```mermaid
flowchart TD
    A["Canonical tokens and component contracts"] --> B["Generated NextStage manifest"]
    B --> C["Deterministic Figma export"]
    C --> D["Palette and scale variables"]
    C --> E["Six semantic collections"]
    E -->|aliases| D
    D --> F["Figma specimens"]
    E --> F
    F --> G["Retrieved Figma design context"]
    G --> H["Validated JSON composition"]
    H --> I["Shared React registry preview"]
    I --> J["Browser, axe and visual checks"]
```

## Reproduce and inspect

```bash
pnpm ds:check
pnpm ds:figma
node scripts/nextstage-figma.mjs --plugin > /tmp/nextstage-variables.js
pnpm ds:figma:check
pnpm ds:validate public/nextstage/examples/figma-release-review.json
```

The generated plugin script is executed in the authorized dedicated Figma file using the Figma Plugin API. It creates missing collections and variables. Existing mismatches, unexpected names and duplicate identifiers are reported before any new writes. Review these differences against the source before updating an existing Figma variable. A change in the repository is an intentional change request, and the script does not delete or overwrite existing Figma content.

`scripts/figma/specimens.mjs` defines the initial component construction function. Generate its Plugin API script after syncing variables:

```bash
node --input-type=module -e 'import {createSpecimens} from "./scripts/figma/specimens.mjs"; console.log(createSpecimens.toString()+"\nreturn await createSpecimens(figma);")' > /tmp/nextstage-specimens.js
```

Execute that script in an empty dedicated Figma design page. Existing specimen boards require inspection and a targeted edit. The actual IDs and design context are recorded in [figma-specimens.json](phase3d/figma-specimens.json); [figma-variables.json](phase3d/figma-variables.json) contains the actual Figma readback.

| Verified mapping | Count |
| --- | ---: |
| Palette colors | 31 |
| Typed scale values | 29 |
| Semantic aliases | 108 |
| Total variables | 168 |
| Theme/appearance combinations | 6 |
| Reusable component specimens | 18 (Card, Button, Status in six combinations) |

Primitive colors use exact RGB values. Numeric pixel scales use a 16px reference for rem conversion, and the original CSS unit or font stack is kept in the variable description and WEB syntax. The two unitless line ratios use Figma's float32 precision. All 168 returned IDs, values, aliases and WEB syntax matched on a second execution, confirming idempotence. The six Card components have their own semantic fills, border, text bindings and instances of the corresponding Button and Status components.

## Design-to-code evidence

The [Vancouver light Card](https://www.figma.com/design/ibTBhMXWENrNIUZtypXthQ?node-id=3-15) was retrieved through Figma design context, including the generated React/Tailwind reference and screenshot. The actual named children were mapped to the existing Card, Status, Text and Button components at `src/design-system/components.tsx`. The resulting [synthetic composition](../../public/nextstage/examples/figma-release-review.json) passes the shared validator with six nodes and is interactive at `/design-system/figma`.

The Figma tool declined Code Connect because the Starter plan lacks the required Organization or Enterprise plan. The recorded node-to-registry mapping and real design context are available without publishing the Figma file or changing the account plan. No Code Connect publication or automatic reverse synchronization is claimed.

## Local validation

The reference Figma card is 320 × 239 px. The React card measured 320 × 239.375 CSS px, with 24px padding, 12px gap, 12px card radius, 1px border, 24px heading, 16px body and 44px button. A visual review prompted a targeted adjustment to Figma's Button and Status label line heights. The final Card screenshot and React card use the same hierarchy, visible content, colors and control geometry. Platform font rendering and subpixel rounding can vary; this is a measured comparison of one specimen, rather than a pixel-identical or automatic roundtrip claim.

The code preview uses the existing validated composition renderer. Its narrow-screen padding follows the reviewed Lab responsive behavior.

- `pnpm ds:check`, `pnpm ds:figma:check`, `pnpm ds:test` (23 tests), `pnpm lint` and `pnpm build` passed.
- The local browser suite passed **1,232 checks** across 16 routes, 320px and 1440px, all six theme/appearance combinations, and 96 axe checks. No errors, axe violations or overflow diagnostics were reported. All 48 existing same-browser Mac screenshot comparisons passed at zero pixel difference against the previously reviewed Phase 3C local capture. Twelve new design-to-code screenshots are baseline pending.
- The full local report, all 60 screenshots and the measured Figma/React comparison are in ignored `test-results/nextstage-phase3d/`. Ubuntu CI must compare against the committed Ubuntu baselines after the branch is approved for push.

The Figma file remains unpublished. The feature branch is local, and release, CI comparison and any new baseline approval await owner review.
