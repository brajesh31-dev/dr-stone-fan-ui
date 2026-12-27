# Troubleshooting Constellation Art

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](constellation-art.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | Native point count and inner radius rebuild abstract SVG polygon with twice as many vertices as outer points; changing radius preserves count. No actual star locations, observation or navigation data. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
