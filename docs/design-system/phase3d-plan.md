# NextStage Phase 3D — Figma interoperability

**Status:** Proposed, pending Phase 3C baseline verification and owner review.

## Proposed scope

1. Preserve the repository token and component contracts as the canonical source. Figma changes can be proposed through reviewed diffs. Agree on this authority direction and the conflict policy before integration.
2. Verify the authenticated Figma account, editable destination and available variable/component tooling. Use a dedicated NextStage Figma file with synthetic specimens and original assets.
3. Define stable variable identifiers, typed values, aliases, and a mapping of the three identities and two explicit appearance modes. Check every existing palette value and semantic role against the canonical contract.
4. Implement a reproducible repository-to-Figma export or synchronization workflow. Verify actual applied values, aliases, missing references and naming drift. Preserve unrelated Figma objects and review changes before overwriting.
5. Build a small component specimen using the actual shared registry contracts. Link eligible Figma components to their corresponding code and demonstrate one representative design-to-code composition in the portfolio preview.
6. Record the actual workflow, mapping fidelity, generated composition validation, visual comparison, limitations and reproducible instructions. Run the existing design system, lint, build and browser quality checks on any changed application code.

## Review decisions

- Approve the proposed repository-to-Figma authority direction and reviewed change policy.
- Confirm which Figma file or workspace should contain NextStage and whether the owner authorizes creating a new design file.
- Agree on the initial specimen and success criteria for the design-to-code demonstration.

No automatic bidirectional synchronization is included in the proposed scope. Any roundtrip claim requires a measured roundtrip. Phase 4 evidence and portfolio case study work follows Phase 3D review.
