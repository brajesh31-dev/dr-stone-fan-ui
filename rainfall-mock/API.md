# Rainfall Mock: native DOM API

[Source](index.html) · [Runtime](rainfall-mock.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=20; value=5 | input: slot 1 |
| `#b` | input; type=range; min=0; max=20; value=8 | input: slot 2 |
| `#c` | input; type=range; min=0; max=20; value=3 | input: slot 3 |
| `#d` | input; type=range; min=0; max=20; value=4 | input: slot 4 |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#bars` (div)
- `#total` (p)
- `#status` (p) role=status

Four manually chosen native range values0–20, default5,8,3,4. Renderer creates one card and native progress per input, max20, with numeric day text. Total is sum and average sum/4 formatted one decimal. These are invented numeric notebook slots, not real rainfall amounts, measured data or forecast.

Native bounds expected; code reads values directly without independent validation. Average always divides fixed4 even if zeros. Rounded text not a separate data ledger. This is fictional arithmetic, no weather prediction or hazard guidance, no export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
