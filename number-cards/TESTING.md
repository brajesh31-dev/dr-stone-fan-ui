# Testing Number Cards

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test number-cards/tests/contract.test.cjs
TEST_ONLY=number-cards node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#add` → `#total` text `12 sum · 12.0 mean`.
2. fill `#value` with `8` → `#total` text `12 sum · 12.0 mean`.
3. click `#add` → `#total` text `20 sum · 10.0 mean`.
4. click `#undo` → `#total` text `12 sum · 12.0 mean`.

Native number input with labelled actions and textual sum/mean.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
