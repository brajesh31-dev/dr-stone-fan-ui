# Star Map: actual DOM state and data contract

[Implementation](../star-map.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#from` | select; no declared attributes | read point index on Connect |
| `#to` | select; no declared attributes | read point index on Connect |
| `#connect` | button; no declared attributes | click: append unique undirected pair |
| `#undo` | button; no declared attributes | click: remove latest pair |

- `#from`: 1 (`1`), 2 (`2`), 3 (`3`), 4 (`4`), 5 (`5`)
- `#to`: 2 (`2`), 1 (`1`), 3 (`3`), 4 (`4`), 5 (`5`)

## Declared outputs

- `#summary` (span)
- `#sky` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Five fixed decorative points in an abstract SVG viewBox. Connect reads native from/to labels1–5, converts to zero-based indices, sorts pair, rejects equal endpoints or duplicate undirected edge. Accepted pair appended; Undo pops most recent. Draw lines then all five dots and text labels. No actual stars, coordinates, sky tracking, navigation or scientific calculation.

## Edge behavior

Edges undirected and unique; choosing equal endpoints is no-op. Pair canonical sort works for existing one-digit indices only. There is no route finding, shortest path, astronomy or location inference. No download or actual star data.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
