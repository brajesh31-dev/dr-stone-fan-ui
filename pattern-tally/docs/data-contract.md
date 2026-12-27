# Pattern Tally: actual DOM state and data contract

[Implementation](../pattern-tally.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#size` | input; type=range; min=4; max=24; value=12 | input: set sample size |
| `#pattern` | select; no declared attributes | input: select a or b deterministic cycle |

- `#pattern`: Two shapes (`a`), Three shapes (`b`)

## Declared outputs

- `#summary` (span)
- `#sample` (div)
- `#result` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Selected sample size4–24 and scheme A two symbols or B three symbols. Array is deterministic cycling sequence from index0, not random distribution. Each span contains one symbol; result counts occurrences in selected scheme order. Default12 with two shapes gives six circles/six hearts.

## Edge behavior

Uneven remainder is assigned to earliest cycle positions, not randomness or probability. Summary counts sample size regardless of pattern choice. Native range constraints only. No scientific sampling, data source, experiment or statistical inference.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
