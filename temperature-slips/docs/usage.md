# Temperature Slips: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Initial Min12 · Max24 · Range12. Add18, same range and four cards. Add30, Max30 and Range18. Undo returns Max24 and Range12. Further Undo removes most recent insertion regardless of sorted position. Reload initial sample.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#range` text = `Min 12 · Max 24 · Range 12`; `#slips .card` count = `4`.
2. Fill `#reading` to `30`. Expect `#range` text = `Min 12 · Max 24 · Range 12`.
3. Click `#add`. Expect `#range` text = `Min 12 · Max 30 · Range 18`.
4. Click `#undo`. Expect `#range` text = `Min 12 · Max 24 · Range 12`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Invalid numeric returns silently, preserving existing cards/result. Blank becomes zero and can be added; unlike integer-only calculations decimal is accepted. Undo can remove initial values, so reload if baseline required. Raw Undo callback relies on native guard. No real temperature units or calibration.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
