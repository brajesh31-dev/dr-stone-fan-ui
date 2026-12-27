# Testing Field Observations

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test field-observations/tests/contract.test.cjs
TEST_ONLY=field-observations node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. named `Specimen Heart leaf` → `#summary` text `0 COUNT / 0 ENTRIES`.
2. click `#record` → `#summary` text `3 COUNT / 1 ENTRIES`.
3. named `Specimen Fern shape` → `#summary` text `3 COUNT / 1 ENTRIES`.
4. select `#plot` with `Garden B` → `#summary` text `3 COUNT / 1 ENTRIES`.
5. fill `#count` with `2` → `#summary` text `3 COUNT / 1 ENTRIES`.
6. click `#record` → `#summary` text `5 COUNT / 2 ENTRIES`.
7. select `#filter` with `Meadow A` → `#summary` text `3 COUNT / 1 ENTRIES`.
8. click `#undo` → `#summary` text `3 COUNT / 1 ENTRIES`.

Generated buttons expose aria-pressed and name, selection restores focus; chart has count/share text.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
