# Star Token Sort: actual DOM state and data contract

[Implementation](../star-token-sort.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | change: filter fixed color |
| `#sort` | select; no declared attributes | change: name or numeric point sort |

- `#color`: All (`All`), Gold (`Gold`), Blue (`Blue`)
- `#sort`: Name (`name`), Point count (`points`)

## Declared outputs

- `#summary` (span)
- `#tokens` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed fictional labels with color and points. Filter All/Gold/Blue then sort by localeCompare on label or ascending numeric points. Original list held unchanged; filtering produces sortable copy. Summary counts visible tokens. North/East/West/South are decorative names, not coordinates, directions or navigation.

## Edge behavior

Filtering and sorting are independent; switching color preserves sort. Point ordering not lexicographic; name ordering depends locale but four fixed names are ordinary English. These are fictional labels only, not actual records or navigation. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
