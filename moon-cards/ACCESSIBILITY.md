# Accessibility: Moon Cards

Native select/buttons and phase text; wrap intentionally keeps edge buttons enabled.

| Selector | Native element | Markup values |
|---|---|---|
| `#select` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](moon-cards.css) · [Testing](TESTING.md)
