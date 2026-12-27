# Integrating Notebook Sequence

Verified GitHub original-code v0.1.0 contains exact original JS/CSS plus package metadata and software license only. Excludes HTML, artwork, neutral substitutes, examples, fixtures, types and media. Requires compatible authorized host markup; GitHub package version and release are verified, public npm submission deferred.

With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/drstone-notebook-sequence@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use the [source markup](index.html) contract in a dedicated page or isolated iframe. Preserve unique IDs and load [stylesheet](notebook-sequence.css) and deferred [classic script](notebook-sequence.js) once. The document-wide selector scope is not a multi-instance custom element. Do not package source illustration or infer runtime exports.

| Selector | Native element | Markup values |
|---|---|---|
| `#sequence` | `HTMLDivElement` |  |
| `#check` | `HTMLButtonElement` |  |
| `#reset` | `HTMLButtonElement` |  |

Fixed four fictional caption labels reorder by adjacent swaps with disabled boundary buttons. Check compares puzzle sequence; result remains stale after later moves until Check. Reset restores original order and clears summary. Word-order game, not scientific procedure.

Host persistence or additional logic is outside this local demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
