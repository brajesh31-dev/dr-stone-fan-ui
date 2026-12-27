# Star Token Sort: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Select Gold to see two cards. Select point count: North5 before West8. Switch Blue: East4 then South6. Return All for four. No actual map or point transaction.

## Exact native interaction walkthrough

1. Select `#color` to `Gold`. Expect `#summary` text = `2 TOKENS`.
2. Select `#sort` to `points`. Expect `#tokens .card:first-child` text = `✦ North · Gold · 5 points`.
3. Select `#color` to `Blue`. Expect `#tokens .card:first-child` text = `✦ East · Blue · 4 points`; `#summary` text = `2 TOKENS`.
4. Select `#color` to `All`. Expect `#summary` text = `4 TOKENS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Filtering and sorting are independent; switching color preserves sort. Point ordering not lexicographic; name ordering depends locale but four fixed names are ordinary English. These are fictional labels only, not actual records or navigation. No export.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
