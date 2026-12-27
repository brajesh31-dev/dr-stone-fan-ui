# Troubleshooting Observation Notes

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](observation-notes.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Add trims title/body, requires both, appends literal record; duplicate titles allowed. Remove splices index, inputs retained. Export explicitly downloads field-notes.txt, title newline body and blank line between records, disabled empty. Invalid blank silently ignored. Only fictional benign notes. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
