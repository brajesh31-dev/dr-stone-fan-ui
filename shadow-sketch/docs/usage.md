# Shadow Sketch: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Change Morning to5, still range11 because smallest4 and largest15. Set Midday to5 and Evening5; all equal gives0 unit range. Reload restores sample11.

## Exact native interaction walkthrough

1. Fill `#morning` to `5`. Expect `#difference` text = `11 unit range`.
2. Fill `#midday` to `5`. Expect `#difference` text = `10 unit range`.
3. Fill `#evening` to `5`. Expect `#difference` text = `0 unit range`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Range is max-minus-min, not pairwise adjacent change, and always nonnegative. Numeric values are invented notebook marks, no units tied to physical observations or safety guidance. No calculation of sunlight or instrument settings, no export.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
