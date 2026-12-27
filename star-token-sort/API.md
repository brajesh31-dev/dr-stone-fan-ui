# Star Token Sort: native DOM API

[Source](index.html) · [Runtime](star-token-sort.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | change: filter fixed color |
| `#sort` | select; no declared attributes | change: name or numeric point sort |

- `#color`: All (`All`), Gold (`Gold`), Blue (`Blue`)
- `#sort`: Name (`name`), Point count (`points`)

Declared output nodes:

- `#summary` (span)
- `#tokens` (div)
- `#status` (p) role=status

Four fixed fictional labels with color and points. Filter All/Gold/Blue then sort by localeCompare on label or ascending numeric points. Original list held unchanged; filtering produces sortable copy. Summary counts visible tokens. North/East/West/South are decorative names, not coordinates, directions or navigation.

Filtering and sorting are independent; switching color preserves sort. Point ordering not lexicographic; name ordering depends locale but four fixed names are ordinary English. These are fictional labels only, not actual records or navigation. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
