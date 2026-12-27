# Testing Observation Notes

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test observation-notes/tests/contract.test.cjs
TEST_ONLY=observation-notes node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#add` → `#summary` text `1 NOTES`.
2. named `Remove Meadow sketch` → `#summary` text `0 NOTES`.

Labelled fields and named Remove buttons; duplicate names require row context; redraw can lose focus.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
