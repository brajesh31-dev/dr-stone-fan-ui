# Flower Counts

![Existing authorized source illustration](assets/flower-counts.webp)

Record invented flower counts across sample plots, calculate a total and average and undo the last observation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions.

Paper cards and calculated text.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](flower-counts.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#name` | `HTMLInputElement` | value=Meadow, maxlength=30 |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50, value=7 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#plots` | `HTMLDivElement` |  |
| `#total` | `HTMLParagraphElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-flower-counts@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
