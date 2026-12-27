# Accessibility: Direction Card

Native angle slider and textual label/list supplement decorative rotation.

| Selector | Native element | Markup values |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359, value=0 |
| `#record` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](direction-card.css) · [Testing](TESTING.md)
