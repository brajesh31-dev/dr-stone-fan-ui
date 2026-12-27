# Integrating Field Observations

Held source-only: exact CSS references existing artwork. No new registry coordinate; source/gallery rights unchanged.

No new registry install command. Use authorized source.

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](field-observations.css) and deferred [classic script](field-observations.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#specimens` | `HTMLDivElement` |  |
| `#plot` | `HTMLSelectElement` |  |
| `#count` | `HTMLInputElement` | type=number, min=1, max=20, value=3 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |

Choose invented shape button, sample plot, integer count 1–20; Record appends, filter derives visible chart totals and entry count, Undo pops latest global entry even hidden. Invalid count rejected. Round shares may not sum exactly 100. Fixed CSS sprite held source-only; no actual plant identification or field instructions.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
