# Daylight Cards: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Two mock native times convert to minutes and subtract on same day. Equal time valid zero. Blank or reversed times set Choose a later sunset and width zero but leave prior margin. No real sunrise/sunset prediction.

| Selector | Native element | Markup values |
|---|---|---|
| `#rise` | `HTMLInputElement` | type=time, value=06:30 |
| `#set` | `HTMLInputElement` | type=time, value=18:15 |

| Selector | Native element | Markup values |
|---|---|---|
| `#duration` | `HTMLParagraphElement` |  |
| `#light` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](daylight-cards.js)
