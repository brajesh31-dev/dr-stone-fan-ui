# Integrating Daylight Cards

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-daylight-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](daylight-cards.css) and deferred [classic script](daylight-cards.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#rise` | `HTMLInputElement` | type=time, value=06:30 |
| `#set` | `HTMLInputElement` | type=time, value=18:15 |

Two mock native times convert to minutes and subtract on same day. Equal time valid zero. Blank or reversed times set Choose a later sunset and width zero but leave prior margin. No real sunrise/sunset prediction.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
