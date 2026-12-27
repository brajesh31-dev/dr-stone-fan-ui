# Accessibility: Constellation Art

Labelled ranges, summary echoes outer count, decorative SVG label.

| Selector | Native element | Markup values |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16, value=8 |
| `#radius` | `HTMLInputElement` | type=range, min=20, max=90, value=50 |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](constellation-art.css) · [Testing](TESTING.md)
