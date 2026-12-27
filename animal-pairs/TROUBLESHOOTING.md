# Troubleshooting Animal Pairs

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](animal-pairs.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Fixed eight symbol cards; matching second reveal commits a pair, mismatch disables all until Hide clears unmatched reveals. Hide works on single reveal too; Restart clears all, fixed deck unchanged. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
