# Accessibility: Daylight Cards

Time labels and duration text independent of track.

| Selector | Native element | Markup values |
|---|---|---|
| `#rise` | `HTMLInputElement` | type=time, value=06:30 |
| `#set` | `HTMLInputElement` | type=time, value=18:15 |

Native controls support ordinary Tab/keyboard behavior. The strip summary is separate from role=status; do not assume automatic announcement after every redraw. Review at 930, 390 and 320 CSS pixels with visible focus, keyboard-only interaction, zoom, wrapping and reduced motion. A review requirement is not formal WCAG conformance.

[Source markup](index.html) · [Styles](daylight-cards.css) · [Testing](TESTING.md)
