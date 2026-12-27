# Calendar Distance: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. UTC midnight parsing, signed day difference rounded, absolute magnitude with earlier/apart and quotient/remainder in weeks. Blank date shows Choose dates and clears weeks; equal dates zero apart. Only invented date arithmetic, no remote calendar/time-zone service.

| Selector | Native element | Markup values |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date, value=2026-12-20 |
| `#end` | `HTMLInputElement` | type=date, value=2026-12-25 |

| Selector | Native element | Markup values |
|---|---|---|
| `#days` | `HTMLParagraphElement` |  |
| `#weeks` | `HTMLParagraphElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](calendar-distance.js)
