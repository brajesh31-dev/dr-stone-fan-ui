# Temperature Slips: diagnosis and verification

[Fixture](../tests/fixtures/scenario.json) · [Data contract](data-contract.md) · [Static test](../tests/contract.test.cjs)

## State-specific diagnosis

Invalid numeric returns silently, preserving existing cards/result. Blank becomes zero and can be added; unlike integer-only calculations decimal is accepted. Undo can remove initial values, so reload if baseline required. Raw Undo callback relies on native guard. No real temperature units or calibration.

Start from a fresh standalone page; compare the actual count/label/property and check event notifications against [native input table](data-contract.md#native-controls). If a dynamic target was replaced, reacquire it rather than holding a stale element.

## Reproduction

Initial Min12 · Max24 · Range12. Add18, same range and four cards. Add30, Max30 and Range18. Undo returns Max24 and Range12. Further Undo removes most recent insertion regardless of sorted position. Reload initial sample.

Inspect the exact selector and all expected assertions in the fixture. Do not remove a disabled guard, change a numeric result or relax an assertion simply to pass a test.

## Verification commands

From the repository root:

```sh
node --check temperature-slips/temperature-slips.js
node --test temperature-slips/tests/contract.test.cjs
```

Static checks verify syntax and declared source contracts, not browser interaction or layout. Existing [repository browser tests](../../tools/test-components.cjs) remain available when the supported browser runtime is installed; run the interaction scenario in a fresh document separately. No actual browser tests, audio or export actions were executed in this documentation pass. Report failures with synthetic inputs, expected/actual state, browser and width, not credentials or real information.

Source gallery art paths are separate from code-only distribution. A missing illustration is not an authorization to reconstruct or redistribute it; use authorized host assets. Review [integration](integration.md) for artifact boundaries and conditional install command.
