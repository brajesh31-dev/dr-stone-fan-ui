# Testing Notebook Sequence

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test notebook-sequence/tests/contract.test.cjs
TEST_ONLY=notebook-sequence node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#check` → `#summary` text `TRY AGAIN`.
2. named `Up Observe` → `#summary` text `TRY AGAIN`.
3. named `Up Count` → `#summary` text `TRY AGAIN`.
4. click `#check` → `#summary` text `CORRECT`.
5. click `#reset` → `#summary` text ``.

Generated Up/Down buttons name captions; redraw does not restore focus.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
