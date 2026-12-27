# Integrating Calendar Distance

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-calendar-distance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](calendar-distance.css) and deferred [classic script](calendar-distance.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#start` | `HTMLInputElement` | type=date, value=2026-12-20 |
| `#end` | `HTMLInputElement` | type=date, value=2026-12-25 |

UTC midnight parsing, signed day difference rounded, absolute magnitude with earlier/apart and quotient/remainder in weeks. Blank date shows Choose dates and clears weeks; equal dates zero apart. Only invented date arithmetic, no remote calendar/time-zone service.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
