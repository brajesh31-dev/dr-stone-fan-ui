# Paper Ruler: actual DOM state and data contract

[Implementation](../paper-ruler.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=20; value=4 | input: read first mock marker |
| `#b` | input; type=range; min=0; max=20; value=15 | input: read second mock marker |

No native select options.

## Declared outputs

- `#summary` (span)
- `#ruler` (svg)
- `#difference` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native range markers A and B each have value0–20; output absolute difference. SVG is rebuilt with one fixed rectangular ruler, 21 decorative tick marks, five numeric labels and two marker lines. Positions are local geometric coordinates only, not a real measuring instrument. Initial4 and15 produce11 mock units apart.

## Edge behavior

Inputs rely on native range bounds. Difference is absolute, no direction, not a signed coordinate or real physical measurement. Do not infer practical calibration, engineering tolerance or physical units from SVG scale. No export or external data.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
