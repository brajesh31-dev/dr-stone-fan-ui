# Testing Flower Counts

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test flower-counts/tests/contract.test.cjs
TEST_ONLY=flower-counts node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#record` → `#total` text `7 total · 7.0 average`.
2. fill `#name` with `Garden` → `#total` text `7 total · 7.0 average`.
3. fill `#count` with `3` → `#total` text `7 total · 7.0 average`.
4. click `#record` → `#total` text `10 total · 5.0 average`.
5. click `#undo` → `#total` text `7 total · 7.0 average`.

Native labels; rows and total/average text; Undo disabled when empty.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
