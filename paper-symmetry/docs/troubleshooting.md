# Paper Symmetry: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Mirror only affects future paint; selecting a shade or toggling mirror does not recolor existing array. Same-color/no-op click still records history; clear on empty also records history. Undo relies on disabled guard at empty and restores colors only, not selected shade/mirror. Decorative symmetry, not material process.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Click Square1 with mirror enabled: two shaded. Click center Square3: three shaded. Toggle Mirror off and click Square6: four shaded. Undo returns3. Clear gives0; Undo restores3.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check paper-symmetry/paper-symmetry.js
node --test paper-symmetry/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
