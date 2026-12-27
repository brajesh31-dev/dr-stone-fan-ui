# Paper Symmetry: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Click Square1 with mirror enabled: two shaded. Click center Square3: three shaded. Toggle Mirror off and click Square6: four shaded. Undo returns3. Clear gives0; Undo restores3.

## Exact native interaction walkthrough

1. Click `#paper button:nth-child(1)`. Expect `#summary` text = `2 SHADED`; `#undo` disabled = `False`.
2. Click `#paper button:nth-child(3)`. Expect `#summary` text = `3 SHADED`.
3. Click `#mirror`. Expect `#summary` text = `3 SHADED`.
4. Click `#paper button:nth-child(6)`. Expect `#summary` text = `4 SHADED`.
5. Click `#undo`. Expect `#summary` text = `3 SHADED`.
6. Click `#clear`. Expect `#summary` text = `0 SHADED`.
7. Click `#undo`. Expect `#summary` text = `3 SHADED`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Mirror only affects future paint; selecting a shade or toggling mirror does not recolor existing array. Same-color/no-op click still records history; clear on empty also records history. Undo relies on disabled guard at empty and restores colors only, not selected shade/mirror. Decorative symmetry, not material process.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
