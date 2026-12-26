# NextStage Phase 3D — Figma interoperability

**Status:** Phase 3D merged and deployed at `4a095ca`; all 60 visual baselines verified and merged at `9274f68`. The [final main CI run](https://github.com/keroken/ai-product-systems-architect/actions/runs/50734098304) passed 1,244 checks with 60 byte-identical comparisons. [Phase 4 plan](phase4-plan.md) is approved and in local implementation.

## Proposed scope

1. Preserve the repository token and component contracts as the canonical source. Figma changes can be proposed through reviewed diffs. Agree on this authority direction and the conflict policy before integration.
2. Verify the authenticated Figma account, editable destination and available variable/component tooling. Use a dedicated NextStage Figma file with synthetic specimens and original assets.
3. Define stable variable identifiers, typed values, aliases, and a mapping of the three identities and two explicit appearance modes. Check every existing palette value and semantic role against the canonical contract.
4. Implement a reproducible repository-to-Figma export or synchronization workflow. Verify actual applied values, aliases, missing references and naming drift. Preserve unrelated Figma objects and review changes before overwriting.
5. Build a small component specimen using the actual shared registry contracts. Link eligible Figma components to their corresponding code and demonstrate one representative design-to-code composition in the portfolio preview.
6. Record the actual workflow, mapping fidelity, generated composition validation, visual comparison, limitations and reproducible instructions. Run the existing design system, lint, build and browser quality checks on any changed application code.

## Approved decisions and implementation

- The owner approved the repository as the source of truth, reviewed change policy, and a dedicated NextStage Figma file in UI Workshop.
- Created [NextStage — Design System](https://www.figma.com/design/ibTBhMXWENrNIUZtypXthQ) with all canonical variables and six synthetic release review specimens.
- The representative Card/Status/Text/Button design context was translated into validated JSON and rendered through the existing registry in `/design-system/figma`. Figma Code Connect returned a supported-plan requirement. Local node-to-registry evidence preserves the mapping.
- See [implementation and verification](phase3d.md) for readback, reproduction and release review details.

No automatic bidirectional synchronization is included in the proposed scope. Any roundtrip claim requires a measured roundtrip. Phase 4 evidence and portfolio case study work follows Phase 3D review.
