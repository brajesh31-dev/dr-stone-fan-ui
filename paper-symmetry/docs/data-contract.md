# Paper Symmetry: actual DOM state and data contract

[Implementation](../paper-symmetry.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#shade` | select; no declared attributes | read selected color on square click |
| `#mirror` | input; type=checkbox; checked=None | read checked on later square click |
| `#undo` | button; no declared attributes | click: pop color snapshot |
| `#clear` | button; no declared attributes | click: push snapshot and clear color array |

- `#shade`: Moss (`#587951`), Terracotta (`#a65c41`), Ochre (`#c4a467`)

## Declared outputs

- `#summary` (span)
- `#paper` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private array of25 colors, initially all #fff8e7. Selecting a shade then activating a square records array snapshot and paints selected square. Mirror checked paints horizontally reflected column in same row; center column maps to itself. Summary counts non-base colors. Undo restores prior array; Clear records snapshot then sets all base, retaining selected shade/mirror.

## Edge behavior

Mirror only affects future paint; selecting a shade or toggling mirror does not recolor existing array. Same-color/no-op click still records history; clear on empty also records history. Undo relies on disabled guard at empty and restores colors only, not selected shade/mirror. Decorative symmetry, not material process.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
