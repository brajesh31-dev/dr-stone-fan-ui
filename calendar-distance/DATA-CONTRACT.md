# Data contract: Calendar Distance

UTC midnight parsing, signed day difference rounded, absolute magnitude with earlier/apart and quotient/remainder in weeks. Blank date shows Choose dates and clears weeks; equal dates zero apart. Only invented date arithmetic, no remote calendar/time-zone service.

| Selector | Native element | Markup values |
|---|---|---|
| `#days` | `HTMLParagraphElement` |  |
| `#weeks` | `HTMLParagraphElement` |  |

State is ephemeral browser memory/input/DOM. No network, actual scientific instruments, identity records or persistent accounts. Common helper definitions are not proof of a wired export. Use only invented benign inputs. [Exact contract](contracts/component.json) includes baseline source digests; [type map](types/component.d.ts) is source-only, not runtime API. [Fixture](tests/fixtures/scenario.json)
