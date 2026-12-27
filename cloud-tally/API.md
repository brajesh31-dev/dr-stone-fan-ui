# Cloud Tally: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Add appends chosen fictional category; per-category tally, progress maximum max(1,total), Undo pops latest. Empty disables Undo; repeated category counts separately. Not actual cloud classification or forecast.

| Selector | Native element | Markup values |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#clouds` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](cloud-tally.js)
