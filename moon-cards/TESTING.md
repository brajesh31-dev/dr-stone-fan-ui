# Testing Moon Cards

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test moon-cards/tests/contract.test.cjs
TEST_ONLY=moon-cards node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. click `#prev` → `#phase` text `Waning crescent`.
2. click `#next` → `#phase` text `New`.
3. select `#select` with `4` → `#phase` text `Full`.
4. click `#next` → `#phase` text `Waning gibbous`.

Native select/buttons and phase text; wrap intentionally keeps edge buttons enabled.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
