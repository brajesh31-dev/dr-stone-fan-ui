# Integrating Constellation Art

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-constellation-art@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](constellation-art.css) and deferred [classic script](constellation-art.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#points` | `HTMLInputElement` | type=range, min=4, max=16, value=8 |
| `#radius` | `HTMLInputElement` | type=range, min=20, max=90, value=50 |

Native point count and inner radius rebuild abstract SVG polygon with twice as many vertices as outer points; changing radius preserves count. No actual star locations, observation or navigation data.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
