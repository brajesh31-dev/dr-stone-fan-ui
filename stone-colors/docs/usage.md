# Stone Colors: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set gray4 for10 total, 40% / 40% / 20%. Set ochre0 and green0 for4 total, 100% / 0% / 0%. Set gray0 for all zero. Reload sample.

## Exact native interaction walkthrough

1. Fill `#gray` to `4`. Expect `#total` text = `10 illustrated stones`; `#summary` text = `40% / 40% / 20%`.
2. Fill `#ochre` to `0`. Expect `#total` text = `6 illustrated stones`.
3. Fill `#green` to `0`. Expect `#summary` text = `100% / 0% / 0%`.
4. Fill `#gray` to `0`. Expect `#total` text = `0 illustrated stones`; `#summary` text = `0% / 0% / 0%`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Independent rounded percentages can sum99 or101, not forced100. Zero-total handled explicitly. Color chips are decorative, no chemistry/mineral guidance, classification, actual specimens or export.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
