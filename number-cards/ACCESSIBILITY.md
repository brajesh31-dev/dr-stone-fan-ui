# Accessibility: Number Cards

Native number input with labelled actions and textual sum/mean.

| Selector | Native element | Markup values |
|---|---|---|
| `#value` | `HTMLInputElement` | type=number, min=0, max=100, value=12 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](number-cards.css) · [Testing](TESTING.md)
