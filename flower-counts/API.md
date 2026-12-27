# Flower Counts: native DOM API

Actual source IDs and native input/change/click events form the interface, not a custom element or public class. Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions.

| Selector | Native element | Markup values |
|---|---|---|
| `#name` | `HTMLInputElement` | value=Meadow, maxlength=30 |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50, value=7 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#plots` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

Generated child nodes are reconstructed by redraw; do not cache child references. Assigning a value programmatically does not dispatch the wired event. Document-wide selector calls require unique compatible markup and one source instance per document.

[Machine-readable contract](contracts/component.json) · [Type-only source map](types/component.d.ts) · [Source script](flower-counts.js)
