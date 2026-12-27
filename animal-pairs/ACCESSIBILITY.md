# Accessibility: Animal Pairs

Named generated buttons expose index and revealed symbol; disabled and recreated cards can lose focus.

| Selector | Native element | Markup values |
|---|---|---|
| `#pairs` | `HTMLDivElement` |  |
| `#hide` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](animal-pairs.css) · [Testing](TESTING.md)
