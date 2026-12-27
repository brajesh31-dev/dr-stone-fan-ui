# Troubleshooting Cloud Tally

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](cloud-tally.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Add appends chosen fictional category; per-category tally, progress maximum max(1,total), Undo pops latest. Empty disables Undo; repeated category counts separately. Not actual cloud classification or forecast. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
