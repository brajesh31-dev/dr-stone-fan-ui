# Integrating Number Cards

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-number-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](number-cards.css) and deferred [classic script](number-cards.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#value` | `HTMLInputElement` | type=number, min=0, max=100, value=12 |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
