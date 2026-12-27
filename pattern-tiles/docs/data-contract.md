# Pattern Tiles: actual DOM state and data contract

[Implementation](../pattern-tiles.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#tile` | select; no declared attributes | read selected symbol on tile click |
| `#undo` | button; no declared attributes | click: restore previous board snapshot |
| `#reset` | button; no declared attributes | click: clear board/history |

- `#tile`: ● (`●`), ◆ (`◆`), ▲ (`▲`)

## Declared outputs

- `#summary` (span)
- `#target` (div)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed six-symbol target circle diamond triangle repeated twice. Private six slots start empty; selected symbol is assigned on tile activation. Summary counts exact index matches. Every tile activation pushes prior array even for no-op. Undo restores preceding edit; Reset clears slots and history, with selected symbol unchanged.

## Edge behavior

Selecting symbol alone does not change tile state. Undo restores board array only, not selected symbol. Reset clears history, so cannot undo reset. No hidden time/score or randomized pattern. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
