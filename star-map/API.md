# Star Map: native DOM API

[Source](index.html) · [Runtime](star-map.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#from` | select; no declared attributes | read point index on Connect |
| `#to` | select; no declared attributes | read point index on Connect |
| `#connect` | button; no declared attributes | click: append unique undirected pair |
| `#undo` | button; no declared attributes | click: remove latest pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`), 5 (`5`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`), 5 (`5`)

Declared output nodes:

- `#summary` (span)
- `#sky` (svg)
- `#status` (p) role=status

Five fixed decorative points in an abstract SVG viewBox. Connect reads native from/to labels1–5, converts to zero-based indices, sorts pair, rejects equal endpoints or duplicate undirected edge. Accepted pair appended; Undo pops most recent. Draw lines then all five dots and text labels. No actual stars, coordinates, sky tracking, navigation or scientific calculation.

Edges undirected and unique; choosing equal endpoints is no-op. Pair canonical sort works for existing one-digit indices only. There is no route finding, shortest path, astronomy or location inference. No download or actual star data.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
