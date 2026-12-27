# Testing Cloud Tally

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test cloud-tally/tests/contract.test.cjs
TEST_ONLY=cloud-tally node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#add` → `#summary` text `1 MOCK CLOUDS`.
2. select `#category` with `Wispy` → `#summary` text `1 MOCK CLOUDS`.
3. click `#add` → `#summary` text `2 MOCK CLOUDS`.
4. click `#undo` → `#summary` text `1 MOCK CLOUDS`.

Count text accompanies progress elements that have no dedicated accessible names; native select and buttons.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
