# Rainfall Mock: actual DOM state and data contract

[Implementation](../rainfall-mock.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=20; value=5 | input: slot 1 |
| `#b` | input; type=range; min=0; max=20; value=8 | input: slot 2 |
| `#c` | input; type=range; min=0; max=20; value=3 | input: slot 3 |
| `#d` | input; type=range; min=0; max=20; value=4 | input: slot 4 |

No native select options.

## Declared outputs

- `#summary` (span)
- `#bars` (div)
- `#total` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four manually chosen native range values0–20, default5,8,3,4. Renderer creates one card and native progress per input, max20, with numeric day text. Total is sum and average sum/4 formatted one decimal. These are invented numeric notebook slots, not real rainfall amounts, measured data or forecast.

## Edge behavior

Native bounds expected; code reads values directly without independent validation. Average always divides fixed4 even if zeros. Rounded text not a separate data ledger. This is fictional arithmetic, no weather prediction or hazard guidance, no export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
