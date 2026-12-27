# Direction Card: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Angle changes decorative SVG arrow and fictional nearest eight-way label by rounded index. Record appends current text; duplicates allowed, no undo/export. No real compass, navigation or magnetic data.

| Selector | Native element | Markup values |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359, value=0 |
| `#record` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#compass` | `SVGSVGElement` | aria-label=Decorative direction diagram |
| `#direction` | `HTMLParagraphElement` |  |
| `#log` | `HTMLDivElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](direction-card.js)
