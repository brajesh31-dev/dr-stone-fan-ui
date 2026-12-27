# Testing Daylight Cards

The existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, verifies source image decode, overflow and page errors. From repository root with the existing pinned browser setup:

```sh
node --test daylight-cards/tests/contract.test.cjs
TEST_ONLY=daylight-cards node tools/test-components.cjs
```

The new static contract checks exact baseline runtime/artwork hashes, native IDs and scenario structure without a browser.

1. fill `#rise` with `07:00` → `#duration` text `11 h 15 min`.
2. fill `#set` with `19:30` → `#duration` text `12 h 30 min`.
3. fill `#set` with `06:00` → `#duration` text `Choose a later sunset`.

Time labels and duration text independent of track.

These new fixture expectations are source-derived; hosted/browser verification is pending. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
