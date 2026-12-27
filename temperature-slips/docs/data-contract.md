# Temperature Slips: actual DOM state and data contract

[Implementation](../temperature-slips.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#reading` | input; type=number; min=-20; max=50; value=18 | read numeric toy field on Add |
| `#add` | button; no declared attributes | click: append finite bounded toy number |
| `#undo` | button; no declared attributes | click: remove latest insertion |

No native select options.

## Declared outputs

- `#summary` (span)
- `#slips` (div)
- `#range` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Initial local array [12,24,16], rendered sorted numeric ascending copy. Add reads numeric field, accepts finite values −20…50 including decimals; native field blank coerces zero. Undo removes last underlying insertion, not last sorted entry, including original baseline entries until empty. Result reports min/max/difference, or No readings. These are fictional notebook numbers only, not temperature measurement or safety guidance.

## Edge behavior

Invalid numeric returns silently, preserving existing cards/result. Blank becomes zero and can be added; unlike integer-only calculations decimal is accepted. Undo can remove initial values, so reload if baseline required. Raw Undo callback relies on native guard. No real temperature units or calibration.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
