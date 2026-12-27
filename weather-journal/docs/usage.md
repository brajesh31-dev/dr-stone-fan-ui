# Weather Journal: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Record default Monday Sunny. Select Tuesday and Cloudy, record again for2 DAYS. Pick Monday Rainy and Record: count remains2 and Monday text updates. Remove Tuesday leaves1 day. Reload clears sample.

## Exact native interaction walkthrough

1. Click `#record`. Expect `#summary` text = `1 DAYS`; `#days .card strong` text = `Monday · ☀ Sunny`.
2. Select `#day` to `Tuesday`. Expect `#summary` text = `1 DAYS`.
3. Select `#weather` to `Cloudy`. Expect `#summary` text = `1 DAYS`.
4. Click `#record`. Expect `#summary` text = `2 DAYS`.
5. Select `#day` to `Monday`. Expect `#summary` text = `2 DAYS`.
6. Select `#weather` to `Rainy`. Expect `#summary` text = `2 DAYS`.
7. Click `#record`. Expect `#summary` text = `2 DAYS`; `#days .card:first-child strong` text = `Monday · ☂ Rainy`.
8. Click `#days .card:nth-child(2) button`. Expect `#summary` text = `1 DAYS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Changing selects alone does not change record. Replacing existing day retains insertion order; remove/re-add appends that day. Object keys only native choices. No export, date sorting, real forecast or hazard planning.

This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
