# Use Number Cards

Open [the illustrated source](index.html) and use invented nonhazardous sample values only. Start from a fresh reload.

1. click `#add` → `#total` text `12 sum · 12.0 mean`.
2. fill `#value` with `8` → `#total` text `12 sum · 12.0 mean`.
3. click `#add` → `#total` text `20 sum · 10.0 mean`.
4. click `#undo` → `#total` text `12 sum · 12.0 mean`.

Add coerces Number and accepts finite 0–100 inclusive, no integer check. Blank coerces zero, decimal accepted, invalid ignored. Sum uses JS arithmetic, mean one decimal; Undo pops latest. No scientific measurement or inference.

No external instrument, real records, or field procedures are part of this demo. [Testing](TESTING.md)
