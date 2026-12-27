# Testing Leaf Sort

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test leaf-sort/tests/contract.test.cjs
TEST_ONLY=leaf-sort node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. select `#shape` with `Round` → `#summary` text `2 SHAPES`.
2. select `#sort` with `size` → `#leaves .card:first-child` text `Shape D · Round · 2 units`.
3. select `#shape` with `All` → `#summary` text `4 SHAPES`.

Labelled native selects; match count and static text cards.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
