# Paper Ruler: native DOM API

[Source](index.html) · [Runtime](paper-ruler.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#a` | input; type=range; min=0; max=20; value=4 | input: read first mock marker |
| `#b` | input; type=range; min=0; max=20; value=15 | input: read second mock marker |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#ruler` (svg)
- `#difference` (p)
- `#status` (p) role=status

Two native range markers A and B each have value0–20; output absolute difference. SVG is rebuilt with one fixed rectangular ruler, 21 decorative tick marks, five numeric labels and two marker lines. Positions are local geometric coordinates only, not a real measuring instrument. Initial4 and15 produce11 mock units apart.

Inputs rely on native range bounds. Difference is absolute, no direction, not a signed coordinate or real physical measurement. Do not infer practical calibration, engineering tolerance or physical units from SVG scale. No export or external data.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
