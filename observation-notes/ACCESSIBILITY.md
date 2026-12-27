# Accessibility: Observation Notes

Labelled fields and named Remove buttons; duplicate names require row context; redraw can lose focus.

| Selector | Native element | Markup values |
|---|---|---|
| `#title` | `HTMLInputElement` | value=Meadow sketch, maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](observation-notes.css) · [Testing](TESTING.md)
