# Constellation Art

![Existing authorized source illustration](assets/constellation-art.webp)

Generate a purely decorative symmetrical star motif using adjustable radius and count.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Native point count and inner radius rebuild abstract SVG polygon with twice as many vertices as outer points; changing radius preserves count. No actual star locations, observation or navigation data.

Circular backing and gold polygon inside fixed viewBox.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](constellation-art.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16, value=8 |
| `#radius` | `HTMLInputElement` | type=range, min=20, max=90, value=50 |

| Selector | Native element | Markup values |
|---|---|---|
| `#art` | `SVGSVGElement` | aria-label=Decorative star motif |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-constellation-art@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
