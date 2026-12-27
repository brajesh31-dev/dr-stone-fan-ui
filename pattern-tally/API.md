# Pattern Tally: native DOM API

[Source](index.html) · [Runtime](pattern-tally.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#size` | input; type=range; min=4; max=24; value=12 | input: set sample size |
| `#pattern` | select; no declared attributes | input: select a or b deterministic cycle |

- `#pattern`: Two shapes (`a`), Three shapes (`b`)

Declared output nodes:

- `#summary` (span)
- `#sample` (div)
- `#result` (p)
- `#status` (p) role=status

Selected sample size4–24 and scheme A two symbols or B three symbols. Array is deterministic cycling sequence from index0, not random distribution. Each span contains one symbol; result counts occurrences in selected scheme order. Default12 with two shapes gives six circles/six hearts.

Uneven remainder is assigned to earliest cycle positions, not randomness or probability. Summary counts sample size regardless of pattern choice. Native range constraints only. No scientific sampling, data source, experiment or statistical inference.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
