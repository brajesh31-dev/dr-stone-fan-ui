# Direction Card

![Existing authorized source illustration](assets/direction-card.webp)

Rotate a decorative compass arrow for invented direction observations; record the current directional label.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Angle changes decorative SVG arrow and fictional nearest eight-way label by rounded index. Record appends current text; duplicates allowed, no undo/export. No real compass, navigation or magnetic data.

Decorative circle, label and path; recorded cards.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](direction-card.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359, value=0 |
| `#record` | `HTMLButtonElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#compass` | `SVGSVGElement` | aria-label=Decorative direction diagram |
| `#direction` | `HTMLParagraphElement` |  |
| `#log` | `HTMLDivElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-direction-card@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
