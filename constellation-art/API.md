# Constellation Art: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Native point count and inner radius rebuild abstract SVG polygon with twice as many vertices as outer points; changing radius preserves count. No actual star locations, observation or navigation data.

| Selector | Native element | Markup values |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16, value=8 |
| `#radius` | `HTMLInputElement` | type=range, min=20, max=90, value=50 |

| Selector | Native element | Markup values |
|---|---|---|
| `#art` | `SVGSVGElement` | aria-label=Decorative star motif |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](constellation-art.js)
