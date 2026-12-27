# Data contract: Flower Counts

Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions.

| Selector | Native element | Markup values |
|---|---|---|
| `#plots` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

State is ephemeral browser memory/input/DOM. No network, actual scientific instruments, identity records or persistent accounts. Common helper definitions are not proof of a wired export. Use only invented benign inputs. [Exact contract](contracts/component.json) includes baseline source digests; [type map](types/component.d.ts) is source-only, not runtime API. [Fixture](tests/fixtures/scenario.json)
