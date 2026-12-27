# Data contract: Number Cards

Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference.

| Selector | Native element | Markup values |
|---|---|---|
| `#numbers` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

State is ephemeral browser memory/input/DOM. No network, actual scientific instruments, identity records or persistent accounts. Common helper definitions are not proof of a wired export. Use only invented benign inputs. [Exact contract](contracts/component.json) includes baseline source digests; [type map](types/component.d.ts) is source-only, not runtime API. [Fixture](tests/fixtures/scenario.json)
