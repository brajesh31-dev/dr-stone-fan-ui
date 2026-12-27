# Number Cards

![Existing authorized source illustration](assets/number-cards.webp)

Add fictional arithmetic values, calculate sum and mean, and undo the last value.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference.

Ordinal value cards and derived summary.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](number-cards.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#value` | `HTMLInputElement` | type=number, min=0, max=100, value=12 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#numbers` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-number-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
