# Notebook Sequence: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Fixed four fictional caption labels reorder by adjacent swaps with disabled boundary buttons. Check compares puzzle sequence; result remains stale after later moves until Check. Reset restores original order and clears summary. Word-order game, not scientific procedure.

| Selector | Native element | Markup values |
|---|---|---|
| `#sequence` | `HTMLDivElement` |  |
| `#check` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#sequence` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](notebook-sequence.js)
