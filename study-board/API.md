# Study Board: native DOM API

[Source](index.html) · [Runtime](study-board.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore preceding array |
| `#reset` | button; no declared attributes | click: restore initial four activities/history |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

Four original toy activity labels start in columns Planned(two), Drawing(one), Finished(one). Clicking enabled task increments its stage by one, retaining fixed original array ordering within each column; finished buttons disabled. Each successful move snapshots whole array. Undo restores preceding full array; Reset returns exact initial sample and clears history. No real project management or scientific instruction.

Stage order is one-direction per click; Undo reverses latest move including previous arrays, not arbitrary chosen task. Reset clears history and restores original sample. This is local fictional progress, no accounts, record sharing or scientific procedures.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
