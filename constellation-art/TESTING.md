# Testing Constellation Art

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test constellation-art/tests/contract.test.cjs
TEST_ONLY=constellation-art node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. fill `#points` with `12` → `#summary` text `12 POINTS`.
2. fill `#radius` with `70` → `#summary` text `12 POINTS`.

Labelled ranges, summary echoes outer count, decorative SVG label.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
