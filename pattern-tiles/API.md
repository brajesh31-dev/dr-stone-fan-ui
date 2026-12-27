# Pattern Tiles: native DOM API

[Source](index.html) · [Runtime](pattern-tiles.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#tile` | select; no declared attributes | read selected symbol on tile click |
| `#undo` | button; no declared attributes | click: restore previous board snapshot |
| `#reset` | button; no declared attributes | click: clear board/history |

- `#tile`: ● (`●`), ◆ (`◆`), ▲ (`▲`)

Declared output nodes:

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

Fixed six-symbol target circle diamond triangle repeated twice. Private six slots start empty; selected symbol is assigned on tile activation. Summary counts exact index matches. Every tile activation pushes prior array even for no-op. Undo restores preceding edit; Reset clears slots and history, with selected symbol unchanged.

Selecting symbol alone does not change tile state. Undo restores board array only, not selected symbol. Reset clears history, so cannot undo reset. No hidden time/score or randomized pattern. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
