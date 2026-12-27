
# Native document architecture

The source collection is a static gallery and 25 isolated HTML documents. The gallery script builds cards from chapter records, filters by search and category, modifies the active preview title/link and loads its selected standalone page in a same-origin iframe. The iframe maintains its own local runtime closure; ResizeObserver fits its main element and the gallery maintains a minimum preview height. A standalone link runs a separate document. Filtering does not mutate the current iframe's model; chapter selection reloads it.

Each chapter has index.html, slug.js, slug.css, local WebP, README, manifest and license. The script is an IIFE, loaded deferred after its document, with document-level querySelector / querySelectorAll, DOM text construction and SVG creation. It is not an exported factory, class, framework module or custom event API. Multiple unmodified components with shared IDs in one document are unsupported. Source-side guide/types, when added, describe native selectors/states rather than callable exports.

## Native model families

- Weather & data: Field Observations records bounded whole counts by fictional motif/plot, then computes filtered summary and chart. Weather Journal uses an object keyed by day; record replaces that day's category, not a new entry. Cloud Tally tracks incremental counts and undo. Direction Card maps decorative angle ranges to labels; Rainfall Mock and Daylight Cards compute arithmetic from synthetic native values; Temperature Slips sorts examples and reports min/max/range.
- Nature & measurement: Leaf Sort filters known sample categories, Paper Ruler compares two mock positions, Stone Colors draws icons from counts, Paper Symmetry reflects optional grid choices with undo. Flower Counts derives average from entries and Pattern Tally generates a repeating sequence. None identifies actual specimens or measures an actual environment.
- Sky & time: Star Map stores distinct decorative segment connections; Moon Cards has a fixed eight-step sequence; Shadow Sketch compares mock lengths; Star Token Sort filters/sorts tokens; Constellation Art draws a decorative SVG polygon; Calendar Distance computes date-only difference from sample inputs, not a forecast or location service.
- Notebook & puzzles: Number Cards records sample arithmetic values; Observation Notes keeps trimmed title/body pairs and explicitly downloads local text; Study Board cycles fictional tasks with undo; Pattern Tiles checks reference matches, Animal Pairs tracks current reveals/matched cards, Notebook Sequence reorders captions and compares their order.

Native state changes are synchronous within a document. Render functions rebuild children and update text or SVG/CSS geometry. Some controls restore focus after regeneration (Field Observations specimen buttons); others need explicit manual review. A native input bound is not a hostile-input API validation guarantee. No persistent store or server endpoint is part of the runtime.

## Strict consumer architecture

The proposed strict v0.1.0 archive does not include HTML/illustrations, source gallery, examples or new source side type files. Field Observations is held entirely source-only due to fixed CSS WebP reference. The 24 other eligible original JS/CSS pairs and umbrella require independently supplied host markup with equivalent IDs/labels/native types arranged before the IIFE runs. Keep document isolation. Native input/change/click is actual interface, not a custom event contract.

Allowed test host markup/art can be loaded independently from the source as a fixture, but JS/CSS requests must resolve to actual installed package files and match audited original bytes. No source runtime fallback. See [Installation](INSTALLATION.md), [Package inventory](PACKAGES.md) and [Testing](TESTING.md). Source and installed views do not communicate through a data bus.
