# Pattern Tiles: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Activate tile1 with circle, get1/6 correct. Select diamond then tile2, get2/6. Undo returns1/6. Reset gives0/6 and disables Undo. No random target or external puzzle service.

## Exact native interaction walkthrough

1. Click `#board button:first-child`. Expect `#summary` text = `1/6 CORRECT`.
2. Select `#tile` to `◆`. Expect `#summary` text = `1/6 CORRECT`.
3. Click `#board button:nth-child(2)`. Expect `#summary` text = `2/6 CORRECT`.
4. Click `#undo`. Expect `#summary` text = `1/6 CORRECT`.
5. Click `#reset`. Expect `#summary` text = `0/6 CORRECT`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Selecting symbol alone does not change tile state. Undo restores board array only, not selected symbol. Reset clears history, so cannot undo reset. No hidden time/score or randomized pattern. No export.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
