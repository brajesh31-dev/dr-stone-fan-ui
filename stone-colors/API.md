# Stone Colors: native DOM API

[Source](index.html) · [Runtime](stone-colors.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#gray` | input; type=range; min=0; max=10; value=3 | input: gray decorative count |
| `#ochre` | input; type=range; min=0; max=10; value=4 | input: ochre decorative count |
| `#green` | input; type=range; min=0; max=10; value=2 | input: green decorative count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#stones` (div)
- `#total` (p)
- `#status` (p) role=status

Three integer range counts0–10; draws one decorative span per selected count in gray, ochre and green order. Total is sum. Summary individually rounds each count/total×100; all-zero model displays 0% / 0% / 0%. Default3,4,2 gives9 illustrated stones and 33% / 44% / 22%. No material identification or real sampling.

Independent rounded percentages can sum99 or101, not forced100. Zero-total handled explicitly. Color chips are decorative, no chemistry/mineral guidance, classification, actual specimens or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
