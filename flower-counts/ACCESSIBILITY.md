# Accessibility: Flower Counts

Native labels; rows and total/average text; Undo disabled when empty.

| Selector | Native element | Markup values |
|---|---|---|
| `#name` | `HTMLInputElement` | value=Meadow, maxlength=30 |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50, value=7 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](flower-counts.css) · [Testing](TESTING.md)
