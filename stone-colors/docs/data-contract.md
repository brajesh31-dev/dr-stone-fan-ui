# Stone Colors: actual DOM state and data contract

[Implementation](../stone-colors.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#gray` | input; type=range; min=0; max=10; value=3 | input: gray decorative count |
| `#ochre` | input; type=range; min=0; max=10; value=4 | input: ochre decorative count |
| `#green` | input; type=range; min=0; max=10; value=2 | input: green decorative count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#stones` (div)
- `#total` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Three integer range counts0–10; draws one decorative span per selected count in gray, ochre and green order. Total is sum. Summary individually rounds each count/total×100; all-zero model displays 0% / 0% / 0%. Default3,4,2 gives9 illustrated stones and 33% / 44% / 22%. No material identification or real sampling.

## Edge behavior

Independent rounded percentages can sum99 or101, not forced100. Zero-total handled explicitly. Color chips are decorative, no chemistry/mineral guidance, classification, actual specimens or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
