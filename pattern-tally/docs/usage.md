# Pattern Tally: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set size5 in two-shape scheme: circles3, hearts2. Select three shapes: circles2, hearts2, diamonds1. Set size6 for two occurrences each. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#size` to `5`. Expect `#result` text = `● 3 · ♥ 2`; `#sample span` count = `5`.
2. Select `#pattern` to `b`. Expect `#result` text = `● 2 · ♥ 2 · ◆ 1`.
3. Fill `#size` to `6`. Expect `#result` text = `● 2 · ♥ 2 · ◆ 2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Uneven remainder is assigned to earliest cycle positions, not randomness or probability. Summary counts sample size regardless of pattern choice. Native range constraints only. No scientific sampling, data source, experiment or statistical inference.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
