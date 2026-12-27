# Use Flower Counts

Open [the illustrated source](index.html) and use invented nonhazardous sample values only. Start from a fresh reload.

1. click `#record` → `#total` text `7 total · 7.0 average`.
2. fill `#name` with `Garden` → `#total` text `7 total · 7.0 average`.
3. fill `#count` with `3` → `#total` text `7 total · 7.0 average`.
4. click `#record` → `#total` text `10 total · 5.0 average`.
5. click `#undo` → `#total` text `7 total · 7.0 average`.

Record trims name and accepts integer 0–50, appends duplicate names separately, derives sum/mean one decimal. Blank numeric value coerces zero; invalid silently ignored. Undo pops latest. No actual gardening, sampling or plant measurement instructions.

No external instrument, real records, or field procedures are part of this demo. [Testing](TESTING.md)
