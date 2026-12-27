# Leaf Sort

![Existing authorized source illustration](assets/leaf-sort.webp)

Classify fictional illustrated leaf shapes by shape or size, filter the collection, and count matches. Not real plant identification.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Four fixed invented shape tuples filtered by category then sorted by name or ascending mock size. All preserves sort; never mutates fixed records. Not real plant identification or physical measurement.

Ordered sample cards with mock units.

Open [index.html](index.html) or serve the authorized folder. The deferred [classic script](leaf-sort.js) uses document-scoped DOM selectors; no runtime dependencies, custom element, exported API, network or persistent store. Fresh reload restores local state.

## Existing controls and outputs

| Selector | Native element | Markup values |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

| Selector | Native element | Markup values |
|---|---|---|
| `#leaves` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-leaf-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Only fictional benign field-notebook models.
