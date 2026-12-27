# Integrating Observation Notes

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-observation-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](observation-notes.css) and deferred [classic script](observation-notes.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#title` | `HTMLInputElement` | value=Meadow sketch, maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#add` | `HTMLButtonElement` |  |
| `#save` | `HTMLButtonElement` |  |
| `#notes` | `HTMLDivElement` |  |

Add trims title/body, requires both, appends literal record; duplicate titles allowed. Remove splices index, inputs retained. Export explicitly downloads field-notes.txt, title newline body and blank line between records, disabled empty. Invalid blank silently ignored. Only fictional benign notes.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
