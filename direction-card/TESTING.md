# Testing Direction Card

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test direction-card/tests/contract.test.cjs
TEST_ONLY=direction-card node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. fill `#angle` with `90` → `#direction` text `E · 90°`.
2. click `#record` → `#direction` text `E · 90°`.
3. fill `#angle` with `180` → `#direction` text `S · 180°`.

Native angle slider and textual label/list supplement decorative rotation.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
