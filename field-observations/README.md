# Field Observations

![Existing authorized source illustration](assets/field-observations.webp)

Choose illustrated fictional leaf-shape observation cards, record counts by sample plot, filter the notebook and derive a live count chart. Undo each entry.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Choose invented shape button, sample plot, integer count 1–20; Record appends, filter derives visible chart totals and entry count, Undo pops latest global entry even hidden. Invalid count rejected. Round shares may not sum exactly 100. Fixed CSS sprite held source-only; no actual plant identification or field instructions.

Existing authorized sprite and per-shape chart; no art distribution.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](field-observations.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#specimens` | `HTMLDivElement` |  |
| `#plot` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=1, max=20, value=3 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#entries` | `HTMLDivElement` |  |
| `#chart` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution

Held source-only: exact CSS references existing artwork. No new registry coordinate; source/gallery rights unchanged.

No new registry install command. Use authorized source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
