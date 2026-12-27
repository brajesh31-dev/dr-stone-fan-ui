# Shadow Sketch: actual DOM state and data contract

[Implementation](../shadow-sketch.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#morning` | input; type=range; min=0; max=20; value=12 | input: first toy value |
| `#midday` | input; type=range; min=0; max=20; value=4 | input: second toy value |
| `#evening` | input; type=range; min=0; max=20; value=15 | input: third toy value |

No native select options.

## Declared outputs

- `#summary` (span)
- `#shadows` (div)
- `#difference` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three hand-entered fictional range values0–20 default12,4,15. Each creates labelled card with numeric value and progress max20; difference=max minus min. No actual shadow geometry, solar position, date, location, time calculation or navigation.

## Edge behavior

Range is max-minus-min, not pairwise adjacent change, and always nonnegative. Numeric values are invented notebook marks, no units tied to physical observations or safety guidance. No calculation of sunlight or instrument settings, no export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
