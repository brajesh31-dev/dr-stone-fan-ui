# Observation Notes: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Add trims title/body, requires both, appends literal record; duplicate titles allowed. Remove splices index, inputs retained. Export explicitly downloads field-notes.txt, title newline body and blank line between records, disabled empty. Invalid blank silently ignored. Only fictional benign notes.

| Selector | Native element | Markup values |
|---|---|---|
| `#title` | `HTMLInputElement` | value=Meadow sketch, maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](observation-notes.js)
