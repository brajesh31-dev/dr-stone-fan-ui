# Field Observations: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Choose invented shape button, sample plot, integer count 1–20; Record appends, filter derives visible chart totals and entry count, Undo pops latest global entry even hidden. Invalid count rejected. Round shares may not sum exactly 100. Fixed CSS sprite held source-only; no actual plant identification or field instructions.

| Selector | Native element | Markup values |
|---|---|---|
| `#specimens` | `HTMLDivElement` |  |
| `#plot` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=1, max=20, value=3 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#entries` | `HTMLDivElement` |  |
| `#chart` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](field-observations.js)
