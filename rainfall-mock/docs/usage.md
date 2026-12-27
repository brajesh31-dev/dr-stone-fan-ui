# Rainfall Mock: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set first slot10; default others sum15, total25 average6.3. Set second slot0, total17 average4.3. Reload sample defaults20 total · 5.0 average. No real weather interpretation.

## Exact native interaction walkthrough

1. Fill `#a` to `10`. Expect `#total` text = `25 total · 6.3 average`.
2. Fill `#b` to `0`. Expect `#total` text = `17 total · 4.3 average`.
3. Fill `#c` to `0`. Expect `#total` text = `14 total · 3.5 average`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native bounds expected; code reads values directly without independent validation. Average always divides fixed4 even if zeros. Rounded text not a separate data ledger. This is fictional arithmetic, no weather prediction or hazard guidance, no export.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
