# Study Board: actual DOM state and data contract

[Implementation](../study-board.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#undo` | button; no declared attributes | click: restore preceding array |
| `#reset` | button; no declared attributes | click: restore initial four activities/history |

No native select options.

## Declared outputs

- `#summary` (span)
- `#board` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four original toy activity labels start in columns Planned(two), Drawing(one), Finished(one). Clicking enabled task increments its stage by one, retaining fixed original array ordering within each column; finished buttons disabled. Each successful move snapshots whole array. Undo restores preceding full array; Reset returns exact initial sample and clears history. No real project management or scientific instruction.

## Edge behavior

Stage order is one-direction per click; Undo reverses latest move including previous arrays, not arbitrary chosen task. Reset clears history and restores original sample. This is local fictional progress, no accounts, record sharing or scientific procedures.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
