# Testing Calendar Distance

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test calendar-distance/tests/contract.test.cjs
TEST_ONLY=calendar-distance node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. fill `#start` with `2028-02-28` → `#days` text `430 days earlier`.
2. fill `#end` with `2028-03-01` → `#days` text `2 days apart`.
3. fill `#end` with `2028-02-27` → `#days` text `1 days earlier`.

Native date labels, readable day/week text.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
