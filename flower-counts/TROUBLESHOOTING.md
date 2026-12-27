# Troubleshooting Flower Counts

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](flower-counts.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
