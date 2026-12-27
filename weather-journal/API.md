# Weather Journal: native DOM API

[Source](index.html) · [Runtime](weather-journal.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#day` | select; no declared attributes | read selected fictional day on Record |
| `#weather` | select; no declared attributes | read selected decorative category on Record |
| `#record` | button; no declared attributes | click: assign day key |

- `#day`: Monday (`Monday`), Tuesday (`Tuesday`), Wednesday (`Wednesday`), Thursday (`Thursday`), Friday (`Friday`)
- `#weather`: Sunny (`Sunny`), Cloudy (`Cloudy`), Rainy (`Rainy`)

Declared output nodes:

- `#summary` (span)
- `#days` (div)
- `#status` (p) role=status

Private object uses native day label as key and chosen Sunny/Cloudy/Rainy symbol category as value. Record inserts or replaces that day; count unique days, not actions. Cards enumerate object insertion order, not weekday sort. Remove deletes day key. No actual date, forecast, location, weather service or persistent journal.

Changing selects alone does not change record. Replacing existing day retains insertion order; remove/re-add appends that day. Object keys only native choices. No export, date sorting, real forecast or hazard planning.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
