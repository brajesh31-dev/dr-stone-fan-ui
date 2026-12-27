# Data contract: Observation Notes

Add trims title/body, requires both, appends literal record; duplicate titles allowed. Remove splices index, inputs retained. Export explicitly downloads field-notes.txt, title newline body and blank line between records, disabled empty. Invalid blank silently ignored. Only fictional benign notes.

| Selector | Native element | Markup values |
|---|---|---|
| `#notes` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser memory/input/DOM. No network, actual scientific instruments, identity records or persistent accounts. Common helper definitions are not proof of a wired export. Use only invented benign inputs. [Exact contract](contracts/component.json) includes baseline source digests; [type map](types/component.d.ts) is source-only, not runtime API. [Fixture](tests/fixtures/scenario.json)
