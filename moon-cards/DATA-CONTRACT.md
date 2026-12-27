# Data contract: Moon Cards

Eight fixed illustration labels/icons. Select uses numeric index zero through seven; Previous/Next wrap and synchronize select, icon, label and one-based summary. No actual astronomy, date/location calculation or prediction.

| Selector | Native element | Markup values |
|---|---|---|
| `#moon` | `HTMLDivElement` |  |
| `#phase` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral browser memory/input/DOM. No network, actual scientific instruments, identity records or persistent accounts. Common helper definitions are not proof of a wired export. Use only invented benign inputs. [Exact contract](contracts/component.json) includes baseline source digests; [type map](types/component.d.ts) is source-only, not runtime API. [Fixture](tests/fixtures/scenario.json)
