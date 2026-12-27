# Paper Symmetry: native DOM API

[Source](index.html) · [Runtime](paper-symmetry.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#shade` | select; no declared attributes | read selected color on square click |
| `#mirror` | input; type=checkbox; checked=None | read checked on later square click |
| `#undo` | button; no declared attributes | click: pop color snapshot |
| `#clear` | button; no declared attributes | click: push snapshot and clear color array |

- `#shade`: Moss (`#587951`), Terracotta (`#a65c41`), Ochre (`#c4a467`)

Declared output nodes:

- `#summary` (span)
- `#paper` (div)
- `#status` (p) role=status

Private array of25 colors, initially all #fff8e7. Selecting a shade then activating a square records array snapshot and paints selected square. Mirror checked paints horizontally reflected column in same row; center column maps to itself. Summary counts non-base colors. Undo restores prior array; Clear records snapshot then sets all base, retaining selected shade/mirror.

Mirror only affects future paint; selecting a shade or toggling mirror does not recolor existing array. Same-color/no-op click still records history; clear on empty also records history. Undo relies on disabled guard at empty and restores colors only, not selected shade/mirror. Decorative symmetry, not material process.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
