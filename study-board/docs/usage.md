# Study Board: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click first Planned task Leaf shapes once moves it to Drawing. Click same task again moves it to Finished, count2/4. Undo returns it to Drawing and count1/4. Reset restores two Planned, one Drawing, one Finished and disables Undo.

## Exact native interaction walkthrough

1. Click `#board .column:first-child button:first-of-type`. Expect `#summary` text = `1/4 FINISHED`; `#board .column:nth-child(2) button` count = `2`.
2. Click `#board .column:nth-child(2) button:first-of-type`. Expect `#summary` text = `2/4 FINISHED`.
3. Click `#undo`. Expect `#summary` text = `1/4 FINISHED`.
4. Click `#reset`. Expect `#summary` text = `1/4 FINISHED`; `#board .column:first-child button` count = `2`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Stage order is one-direction per click; Undo reverses latest move including previous arrays, not arbitrary chosen task. Reset clears history and restores original sample. This is local fictional progress, no accounts, record sharing or scientific procedures.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
