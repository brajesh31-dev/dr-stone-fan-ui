# Shadow Sketch: native DOM API

[Source](index.html) · [Runtime](shadow-sketch.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#morning` | input; type=range; min=0; max=20; value=12 | input: first toy value |
| `#midday` | input; type=range; min=0; max=20; value=4 | input: second toy value |
| `#evening` | input; type=range; min=0; max=20; value=15 | input: third toy value |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#shadows` (div)
- `#difference` (p)
- `#status` (p) role=status

Three hand-entered fictional range values0–20 default12,4,15. Each creates labelled card with numeric value and progress max20; difference=max minus min. No actual shadow geometry, solar position, date, location, time calculation or navigation.

Range is max-minus-min, not pairwise adjacent change, and always nonnegative. Numeric values are invented notebook marks, no units tied to physical observations or safety guidance. No calculation of sunlight or instrument settings, no export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
