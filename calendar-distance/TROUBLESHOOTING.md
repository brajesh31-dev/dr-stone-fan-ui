# Troubleshooting Calendar Distance

| Symptom | Review |
|---|---|
| Empty initial model | Verify [markup](index.html) and [script](calendar-distance.js) are compatible and loaded in order. |
| Programmatic edit does nothing | Use the actual native handler, not only property assignment. |
| State unexpected | UTC midnight parsing, signed day difference rounded, absolute magnitude with earlier/apart and quotient/remainder in weeks. Blank date shows Choose dates and clears weeks; equal dates zero apart. Only invented date arithmetic, no remote calendar/time-zone service. |
| Reload lost prior state | Expected local ephemeral model. |
| Missing artwork | Existing authorized asset sibling belongs in illustrated source only. |

For a reproducible report provide revision, browser, width, input/action, observed and expected text, without personal data. [Testing](TESTING.md)
