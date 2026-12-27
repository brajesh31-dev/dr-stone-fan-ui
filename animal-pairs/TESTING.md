# Testing Animal Pairs

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test animal-pairs/tests/contract.test.cjs
TEST_ONLY=animal-pairs node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. named `Animal card 1` → `#summary` text `0/4 MATCHED`.
2. named `Animal card 6` → `#summary` text `1/4 MATCHED`.
3. click `#reset` → `#summary` text `0/4 MATCHED`.

Named generated buttons expose index and revealed symbol; disabled and recreated cards can lose focus.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
