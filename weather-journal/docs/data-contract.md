# Weather Journal: actual DOM state and data contract

[Implementation](../weather-journal.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#day` | select; no declared attributes | read selected fictional day on Record |
| `#weather` | select; no declared attributes | read selected decorative category on Record |
| `#record` | button; no declared attributes | click: assign day key |

- `#day`: Monday (`Monday`), Tuesday (`Tuesday`), Wednesday (`Wednesday`), Thursday (`Thursday`), Friday (`Friday`)
- `#weather`: Sunny (`Sunny`), Cloudy (`Cloudy`), Rainy (`Rainy`)

## Declared outputs

- `#summary` (span)
- `#days` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private object uses native day label as key and chosen Sunny/Cloudy/Rainy symbol category as value. Record inserts or replaces that day; count unique days, not actions. Cards enumerate object insertion order, not weekday sort. Remove deletes day key. No actual date, forecast, location, weather service or persistent journal.

## Edge behavior

Changing selects alone does not change record. Replacing existing day retains insertion order; remove/re-add appends that day. Object keys only native choices. No export, date sorting, real forecast or hazard planning.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
