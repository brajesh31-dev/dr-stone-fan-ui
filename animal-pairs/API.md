# Animal Pairs: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Fixed eight symbol cards; matching second reveal commits a pair, mismatch disables all until Hide clears unmatched reveals. Hide works on single reveal too; Restart clears all, fixed deck unchanged.

| Selector | Native element | Markup values |
|---|---|---|
| `#pairs` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#pairs` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](animal-pairs.js)
