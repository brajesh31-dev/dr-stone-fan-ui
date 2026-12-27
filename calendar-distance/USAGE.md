# Use Calendar Distance

Open [the illustrated source](index.html) and use invented nonhazardous sample values only. Start from a fresh reload.

1. fill `#start` with `2028-02-28` → `#days` text `430 days earlier`.
2. fill `#end` with `2028-03-01` → `#days` text `2 days apart`.
3. fill `#end` with `2028-02-27` → `#days` text `1 days earlier`.

UTC midnight parsing, signed day difference rounded, absolute magnitude with earlier/apart and quotient/remainder in weeks. Blank date shows Choose dates and clears weeks; equal dates zero apart. Only invented date arithmetic, no remote calendar/time-zone service.

No external instrument, real records, or field procedures are part of this demo. [Testing](TESTING.md)
