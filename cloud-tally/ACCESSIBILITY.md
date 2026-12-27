# Accessibility: Cloud Tally

Count text accompanies progress elements that have no dedicated accessible names; native select and buttons.

| Selector | Native element | Markup values |
|---|---|---|
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](cloud-tally.css) · [Testing](TESTING.md)
