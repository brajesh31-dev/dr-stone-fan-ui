# Daylight Cards

![Existing authorized source illustration](assets/daylight-cards.webp)

Compare two fictional sunrise/sunset times and compute the length of the mock daylight interval.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two mock native times convert to minutes and subtract on same day. Equal time valid zero. Blank or reversed times set Choose a later sunset and width zero but leave prior margin. No real sunrise/sunset prediction.

Track position and width show an invented interval.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](daylight-cards.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#rise` | `HTMLInputElement` | type=time, value=06:30 |
| `#set` | `HTMLInputElement` | type=time, value=18:15 |

| Selector | Native element | Markup values |
|---|---|---|
| `#duration` | `HTMLParagraphElement` |  |
| `#light` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-daylight-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
