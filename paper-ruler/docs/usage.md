# Paper Ruler: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set A18 while B15, read3 mock units apart. Set B6, read12. Set A6 to get0, then repeat with reversed ordering for symmetry. No physical measurement or calibration.

## Exact native interaction walkthrough

1. Fill `#a` to `18`. Expect `#difference` text = `3 mock units apart`.
2. Fill `#b` to `6`. Expect `#difference` text = `12 mock units apart`.
3. Fill `#a` to `6`. Expect `#difference` text = `0 mock units apart`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Inputs rely on native range bounds. Difference is absolute, no direction, not a signed coordinate or real physical measurement. Do not infer practical calibration, engineering tolerance or physical units from SVG scale. No export or external data.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
