# Troubleshooting Number Cards

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](number-cards.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
