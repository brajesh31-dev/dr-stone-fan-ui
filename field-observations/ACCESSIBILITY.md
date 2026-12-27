# Accessibility: Field Observations

Generated buttons expose aria-pressed and name, selection restores focus; chart has count/share text.

| Selector | Native element | Markup values |
|---|---|---|
| `#specimens` | `HTMLDivElement` |  |
| `#plot` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=1, max=20, value=3 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](field-observations.css) · [Testing](TESTING.md)
