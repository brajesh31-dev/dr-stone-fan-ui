# Integrating Flower Counts

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-flower-counts@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](flower-counts.css) and deferred [classic script](flower-counts.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#name` | `HTMLInputElement` | value=Meadow, maxlength=30 |
| `#count` | `HTMLInputElement` | type=number, min=0, max=50, value=7 |
| `#record` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
