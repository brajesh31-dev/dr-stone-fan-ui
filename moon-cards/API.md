# Moon Cards: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Eight fixed illustration labels/icons. Select uses numeric index zero through seven; Previous/Next wrap and synchronize select, icon, label and one-based summary. No actual astronomy, date/location calculation or prediction.

| Selector | Native element | Markup values |
|---|---|---|
| `#select` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#moon` | `HTMLDivElement` |  |
| `#phase` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](moon-cards.js)
