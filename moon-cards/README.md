# Moon Cards

![Existing authorized source illustration](assets/moon-cards.webp)

Explore a decorative eight-step moon illustration sequence, select a phase and move forwards or backwards.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Eight fixed illustration labels/icons. Select uses numeric index zero through seven; Previous/Next wrap and synchronize select, icon, label and one-based summary. No actual astronomy, date/location calculation or prediction.

Decorative symbol with text phase and ordinal.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](moon-cards.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#select` | `HTMLSelectElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#moon` | `HTMLDivElement` |  |
| `#phase` | `HTMLParagraphElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-moon-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
