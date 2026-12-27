# Number Cards: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference.

| Selector | Native element | Markup values |
|---|---|---|
| `#value` | `HTMLInputElement` | type=number, min=0, max=100, value=12 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#numbers` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](number-cards.js)
