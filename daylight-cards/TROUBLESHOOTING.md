# Troubleshooting Daylight Cards

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](daylight-cards.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Two mock native times convert to minutes and subtract on same day. Equal time valid zero. Blank or reversed times set Choose a later sunset and width zero but leave prior margin. No real sunrise/sunset prediction. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
