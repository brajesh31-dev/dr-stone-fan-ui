# Temperature Slips: native DOM API

[Source](index.html) · [Runtime](temperature-slips.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#reading` | input; type=number; min=-20; max=50; value=18 | read numeric toy field on Add |
| `#add` | button; no declared attributes | click: append finite bounded toy number |
| `#undo` | button; no declared attributes | click: remove latest insertion |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#slips` (div)
- `#range` (p)
- `#status` (p) role=status

Initial local array [12,24,16], rendered sorted numeric ascending copy. Add reads numeric field, accepts finite values −20…50 including decimals; native field blank coerces zero. Undo removes last underlying insertion, not last sorted entry, including original baseline entries until empty. Result reports min/max/difference, or No readings. These are fictional notebook numbers only, not temperature measurement or safety guidance.

Invalid numeric returns silently, preserving existing cards/result. Blank becomes zero and can be added; unlike integer-only calculations decimal is accepted. Undo can remove initial values, so reload if baseline required. Raw Undo callback relies on native guard. No real temperature units or calibration.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
