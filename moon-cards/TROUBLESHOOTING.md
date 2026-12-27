# Troubleshooting Moon Cards

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](moon-cards.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Eight fixed illustration labels/icons. Select uses numeric index zero through seven; Previous/Next wrap and synchronize select, icon, label and one-based summary. No actual astronomy, date/location calculation or prediction. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
