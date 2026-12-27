# Dr. Stone: Science Future – Unofficial Fan UI

25 independent functional fictional nonhazardous observation, arithmetic, paper measurement, decorative sky and notebook puzzle instruments. Inspired by [Dr. Stone: Science Future](https://dr-stone.jp/character/) Part 3, ranked #6 in [Anime Corner Spring 2026 Anime of the Season](https://animecorner.me/spring-2026-anime-of-the-season-rankings/). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not clinical assessment or personal profiling; no external actions.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

![Existing unofficial field notebook cover](art/diary-cover.webp)

## Components

- [Field Observations](field-observations/): Choose illustrated fictional leaf-shape observation cards, record counts by sample plot, filter the notebook and derive a live count chart. Undo each entry. · [Existing illustration](field-observations/assets/field-observations.webp)
- [Weather Journal](weather-journal/): Record fictional daily weather observations, count categories and remove entries. · [Existing illustration](weather-journal/assets/weather-journal.webp)
- [Cloud Tally](cloud-tally/): Tally fictional cloud illustration categories and show each count proportion with undo. · [Existing illustration](cloud-tally/assets/cloud-tally.webp)
- [Direction Card](direction-card/): Rotate a decorative compass arrow for invented direction observations; record the current directional label. · [Existing illustration](direction-card/assets/direction-card.webp)
- [Rainfall Mock](rainfall-mock/): Enter invented rainfall amounts for four days and calculate their total and average; no real weather or safety guidance. · [Existing illustration](rainfall-mock/assets/rainfall-mock.webp)
- [Daylight Cards](daylight-cards/): Compare two fictional sunrise/sunset times and compute the length of the mock daylight interval. · [Existing illustration](daylight-cards/assets/daylight-cards.webp)
- [Temperature Slips](temperature-slips/): Sort invented daily temperature numbers and calculate minimum, maximum and range. · [Existing illustration](temperature-slips/assets/temperature-slips.webp)
- [Leaf Sort](leaf-sort/): Classify fictional illustrated leaf shapes by shape or size, filter the collection, and count matches. Not real plant identification. · [Existing illustration](leaf-sort/assets/leaf-sort.webp)
- [Paper Ruler](paper-ruler/): Compare two fictional paper-ruler marker positions and calculate their absolute difference. · [Existing illustration](paper-ruler/assets/paper-ruler.webp)
- [Stone Colors](stone-colors/): Count fictional illustrated stones by three color groups and display live proportions. · [Existing illustration](stone-colors/assets/stone-colors.webp)
- [Paper Symmetry](paper-symmetry/): Draw a fictional paper-grid symmetry study with optional horizontal reflection and undo. · [Existing illustration](paper-symmetry/assets/paper-symmetry.webp)
- [Flower Counts](flower-counts/): Record invented flower counts across sample plots, calculate a total and average and undo the last observation. · [Existing illustration](flower-counts/assets/flower-counts.webp)
- [Pattern Tally](pattern-tally/): Compare repeated fictional leaf shapes in a displayed sample, count each category and reset. · [Existing illustration](pattern-tally/assets/pattern-tally.webp)
- [Star Map](star-map/): Connect decorative fictional stars and count distinct lines; prevent duplicate connections and undo. · [Existing illustration](star-map/assets/star-map.webp)
- [Moon Cards](moon-cards/): Explore a decorative eight-step moon illustration sequence, select a phase and move forwards or backwards. · [Existing illustration](moon-cards/assets/moon-cards.webp)
- [Shadow Sketch](shadow-sketch/): Compare three invented drawn shadow lengths, display a bar chart and calculate the longest and shortest samples. No real outdoor measurement guidance. · [Existing illustration](shadow-sketch/assets/shadow-sketch.webp)
- [Star Token Sort](star-token-sort/): Sort fictional decorative star tokens by point count or color and filter a chosen color. · [Existing illustration](star-token-sort/assets/star-token-sort.webp)
- [Constellation Art](constellation-art/): Generate a purely decorative symmetrical star motif using adjustable radius and count. · [Existing illustration](constellation-art/assets/constellation-art.webp)
- [Calendar Distance](calendar-distance/): Compare two fictional field journal dates and calculate elapsed days, including leap years. · [Existing illustration](calendar-distance/assets/calendar-distance.webp)
- [Number Cards](number-cards/): Add fictional arithmetic values, calculate sum and mean, and undo the last value. · [Existing illustration](number-cards/assets/number-cards.webp)
- [Observation Notes](observation-notes/): Create fictional field observation notes, list them in order and export a local text copy. · [Existing illustration](observation-notes/assets/observation-notes.webp)
- [Study Board](study-board/): Move fictional nonhazardous classroom research tasks through planned, drawing and finished stages; undo. · [Existing illustration](study-board/assets/study-board.webp)
- [Pattern Tiles](pattern-tiles/): Place decorative shape tiles into a board to match a reference pattern and undo placements. · [Existing illustration](pattern-tiles/assets/pattern-tiles.webp)
- [Animal Pairs](animal-pairs/): Reveal fictional animal silhouette cards to match pairs, hide unmatched cards and restart. · [Existing illustration](animal-pairs/assets/animal-pairs.webp)
- [Notebook Sequence](notebook-sequence/): Reorder four fictional observation-caption cards into a notebook sequence and check the result. · [Existing illustration](notebook-sequence/assets/notebook-sequence.webp)

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No public-registry availability is asserted; public npm staging remains deferred.

## Extended usage and integration guide

- [Project at a glance](#project-at-a-glance)
- [Open the working notebook](#open-the-working-notebook)
- [Local setup](#local-setup)
- [Visual language and document structure](#visual-language-and-document-structure)
- [Worked chapter examples](#worked-chapter-examples)
- [Independent source and local archive layout](#independent-source-and-local-archive-layout)
- [Local offline archive installation](#local-offline-archive-installation)
- [Verification and current evidence](#verification-and-current-evidence)
- [Safety, accessibility and privacy boundaries](#safety-accessibility-and-privacy-boundaries)
- [Distribution status](#distribution-status)
- [Developer and governance guides](#developer-and-governance-guides)
- [Troubleshooting](#troubleshooting)
- [Contribution and rights](#contribution-and-rights)

## Project at a glance

The collection is an illustrated field notebook of small local UI exercises. A chapter lets a reader explore fictional shapes, counts, dates, patterns and reversible paper puzzles. Every example is an independent working document. The gallery introduces and indexes the examples; it is not a single shared account or data store. The theme is peaceful, nonhazardous learning rather than instructions to reproduce the anime's experiments. An illustrated control is successful when its actual native input changes the relevant result.

| Detail | Reviewed source baseline |
| --- | --- |
| Chapter count | 25 standalone HTML/CSS/JS documents |
| Gallery categories | Weather & data (7), Nature & measurement (6), Sky & time (6), Notebook & puzzles (6) |
| Visual assets | 26 expected WebP files: one journal cover and one per chapter |
| Runtime | No component runtime dependencies or bundling needed |
| Browser verification | Chromium at 930, 390 and 320px, reduced motion at 320 |
| Local archive verification | 25 component packages and one umbrella |
| Source manifest version | 0.1.0 |
| Deployment | [Current illustrated Pages gallery](https://brajesh31-dev.github.io/dr-stone-fan-ui/) |
| Distribution | 26 illustrated local archives; verified v0.1.0 strict original-code 24 + umbrella on GitHub |

The preserved historical verification revision is [2615dfc](https://github.com/brajesh31-dev/dr-stone-fan-ui/commit/2615dfca357bfc95d5426bc3943f5e99dce79bc5). Its [Pages workflow](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/51374105425) passed verification and deployment. [Historical CodeQL Setup run 51499964175](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/51499964175) succeeded overall but the JavaScript/TypeScript analysis job failed; Actions analysis and Adjust Configuration succeeded. That is a coverage gap, and not a successful JavaScript audit or proof of an actual vulnerability. Use the [security policy](SECURITY.md) for the limits and reporting route. The present source audit uses baseline 574d676b876aea3502c8b5fbae70b994b608395d; the historical results belong to the earlier revision. This documentation does not introduce a chapter or claim a new release.

## Open the working notebook

Open the [public field notebook](https://brajesh31-dev.github.io/dr-stone-fan-ui/) and use Open the field notebook to reach the directory. Search for a chapter name or words in its description, or use one of the four groups. Search and category operate together; clearing the typed term and choosing All restores the complete directory. Category counts and the visible search result help a reader distinguish a filtered list from the overall 25 chapters.

Each chapter card has its original contextual illustration, description, native preview button and a separate standalone link. Choose Try chapter to load a working document below the directory, then operate one real input and inspect the corresponding text or state. The preview's title and link change to the selected chapter. Filtering the index is not a request to reset the current example; selecting a chapter loads an independent document. Both the embedded document and the standalone page are local demonstrations, not collaborative editing sessions.

The Field Observations preview is the initial chapter. Select one illustrated fictional shape, adjust the sample plot/count and record. The result is a real local chart and text, not a rate from an external sensor. Visit the standalone link to run a separate document with its own state. Reloading a chapter starts from its defaults; do not use the sample as an actual personal note backup, field record or observation database.

## Local setup

Clone or download the source through GitHub. No framework build is required to use the source gallery.

```sh
git clone https://github.com/brajesh31-dev/dr-stone-fan-ui.git
cd dr-stone-fan-ui
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The loopback bind is deliberately local: do not expose an entire development checkout through a public HTTP server. Stop the server with Ctrl+C after local review. Keep the chapter's matching HTML, CSS, JavaScript and asset folder together. You can also serve just the chapter:

```sh
cd field-observations
python3 -m http.server 8001 --bind 127.0.0.1
```

Open `http://127.0.0.1:8001/`. Playwright does not need to be installed to read a working page. Its purpose is browser regression, not runtime deployment.

## Visual language and document structure

The [visual direction](DESIGN.md) is moss green, terracotta and natural paper with ink-rule patterns. An illustrated field report introduces each chapter, while the live model and its controls form an independent scene. Repeated category markers and textual result strips support navigation. The existing original WebP imagery should provide context, not obscure the controls or substitute for an updated model.

![Existing fictional leaf-shape field observation illustration](field-observations/assets/field-observations.webp)

In Field Observations, four motif choices derive their portrait crops from the chapter illustration. The native buttons expose descriptive names and pressed state. The chart's numeric labels, sample counts and totals provide separate textual confirmation of the visual proportions. Mouse, keyboard and actual model behavior matter more than a static preview of the artwork.

Other chapters use ordinary sliders, selects, numerical inputs, date/time fields, checkboxes or native buttons. Their independent CSS files share related notebook motifs, not a centrally exported design-token system. The present source is not a custom element library, framework adapter or documented typed public SDK. Repeating identical document-scoped IDs in one DOM is not a supported multi-instance API. Use separate documents for isolated examples.

## Worked chapter examples

The component list above records the existing 25 descriptions exactly. The following usage scenarios clarify the actual shipped interactions, keeping all sample data fictional.

### Weather and data

[Field Observations](field-observations/) chooses from Round leaf, Heart leaf, Fern shape and Grass shape. The count is a whole number from 1 to 20. Selecting a specimen redraws choices and focuses the replacement button. Recording the initial Heart leaf count 3 yields 3 COUNT / 1 ENTRIES; recording Fern shape count 2 in Garden B yields 5 COUNT / 2 ENTRIES. With all plots, the heart-leaf row accounts for 60 percent; switching the filter to Meadow A returns the visible count to 3. Returning to All plots and Undo removes the last recorded insertion. Chart counts derive from filtered records, not a real environment.

[Weather Journal](weather-journal/) records invented daily observations. Record the default entry, select Tuesday and Cloudy, then record again; the displayed count becomes 2 DAYS. Remove Monday and one day remains. [Cloud Tally](cloud-tally/) adds categories to a fictional cloud tally, and Undo returns the previous count. [Direction Card](direction-card/) displays a decorative angle-to-label mapping; angle 90 shows E · 90°, and Record adds that local label. These examples are not a forecast, a source of location or real compass instructions.

[Rainfall Mock](rainfall-mock/) derives sum and mean from the four current fictional values. The existing fixture changes the first reading to 9, shows 24 total / 6.0 average, then changes the second to 0 for 16 total / 4.0 average. [Daylight Cards](daylight-cards/) compares invented times within the same mock day: 07:00 and 19:30 yields 12 h 30 min; a value 06:00 for sunset produces Choose a later sunset. Equal times calculate zero duration, despite the message describing a later sunset, and the component does not infer a following day, location or solar calculation. [Temperature Slips](temperature-slips/) adds local numbers, sorts and reports minimum, maximum and range; adding 30 yields Min 12 · Max 30 · Range 18, with Undo restoring the previous local model.

### Nature and measurement

[Leaf Sort](leaf-sort/) classifies illustrated sample shape categories. Filter Round for two illustrated shapes; select size sorting to compare ordering. It cannot identify a real leaf. [Paper Ruler](paper-ruler/) reports the absolute difference between invented marker positions, such as 18 and 6 → 12 mock units apart; this is not a calibrated ruler. [Stone Colors](stone-colors/) counts illustrated stones by color group, and its visible sample count changes alongside the numeric sum.

[Paper Symmetry](paper-symmetry/) fills paper grid squares and optionally reflects the selection; an initial Square 1 activation produces two shaded cells, and Undo returns to zero. [Flower Counts](flower-counts/) records invented named samples and derives totals/averages; two fixture counts yield 10 total and 5.0 average, Undo returns 7 total and 7.0 average. [Pattern Tally](pattern-tally/) generates a decorative sequence and counts its shapes; size 15 and pattern b yield five of each of three motifs. Every example is an abstract local model, not biological identification, material measurement or actual observations.

### Sky and time

[Star Map](star-map/) connects two decorative star points. Repeating the same connection does not increase the SVG line count; Undo removes the recorded line. [Moon Cards](moon-cards/) presents eight illustration steps; select Full, advance to Waning gibbous and go back to Full. No astronomical prediction or observation schedule is provided.

[Shadow Sketch](shadow-sketch/) derives a difference between invented drawn lengths, not from a real shadow or sun position. [Star Token Sort](star-token-sort/) filters and sorts decorative tokens, for example Gold shows two matching tokens. [Constellation Art](constellation-art/) generates a symmetrical SVG polygon; 12 selected points yield 24 coordinate pairs in the polygon, including alternating positions, rather than a real stellar chart. Changing radius does not change the selected point count. [Calendar Distance](calendar-distance/) compares mock dates parsed at UTC midnight and reports the signed direction of the elapsed calendar-day difference. The fixture 2028-02-28 to 2028-03-01 yields 2 days apart, including the leap day. It is not a time-zone scheduling system.

### Notebook and puzzles

[Number Cards](number-cards/) appends fictional arithmetic values and reports sum/mean. The initial example value 12 plus 8 gives 20 sum / 10.0 mean; Undo returns 12 sum / 12.0 mean. [Observation Notes](observation-notes/) stores trimmed nonempty title/body strings in memory, lists them in insertion order, allows removing entries and downloads the local result as field-notes.txt. Use only invented contents; a local export does not make any data publicly shared or safe to disclose.

[Study Board](study-board/) moves fictional classroom task labels through local stages, and provides Undo. [Pattern Tiles](pattern-tiles/) assigns shape tiles to six positions, compares with a decorative reference and supports undo. [Animal Pairs](animal-pairs/) reveals local illustrated symbol cards, marks a matched pair and can hide nonmatching exposed cards or restart. Cards already shown or matched are disabled, and the initial model has four pairs. The fixture flips card1 and card6 for 1/4 MATCHED, then Reset returns 0/4. [Notebook Sequence](notebook-sequence/) reorders four fictional observation-caption cards and checks the order; the local output moves from TRY AGAIN to CORRECT using the actual reorder controls. No validation against outside records is implied.

## Independent source and local archive layout

```text
dr-stone-fan-ui/
  index.html                 gallery shell
  gallery.css                field notebook presentation
  gallery.js                 index, filters, iframe and selection behavior
  art/diary-cover.webp       original illustrated cover
  README.md                  project and local usage guide
  DESIGN.md                  visual direction
  LICENSE                    original-code rights boundary
  package.json               umbrella illustrated source archive
  field-observations/
    index.html
    field-observations.css
    field-observations.js
    assets/field-observations.webp
    README.md
    LICENSE
    package.json
  tools/
    test-components.cjs
    test-gallery.cjs
    verify-all.cjs
    verify-pack.sh
  .github/workflows/gallery.yml
```

The other chapter directories follow the same seven-file source structure. The umbrella manifest's explicit file list is used by the existing workflow to assemble Pages. The component manifests list HTML, CSS, JS, README, LICENSE and assets. Current component names are `@brajesh31-dev/drstone-<slug>`; umbrella `@brajesh31-dev/dr-stone-fan-ui`. Version 0.1.0 is a source manifest value, not a published package version.

## Local offline archive installation

The existing [archive verifier](tools/verify-pack.sh) uses temporary folders for packing and offline installation with scripts disabled. For a single component, use the same pattern, keeping all new files out of the checkout:

```sh
ROOT="$PWD"
TARGET=field-observations
WORK="$(mktemp -d)"
mkdir "$WORK/archives" "$WORK/consumer"
export npm_config_cache="$WORK/cache"
npm pack "$ROOT/$TARGET" --pack-destination "$WORK/archives" \
  --offline --ignore-scripts --no-audit --no-fund
ARCHIVE="$(find "$WORK/archives" -maxdepth 1 -type f -name '*.tgz' -print -quit)"
test -n "$ARCHIVE"
(cd "$WORK/consumer" && npm install --offline --ignore-scripts \
  --no-package-lock --no-audit --no-fund "$ARCHIVE")
test -f "$WORK/consumer/node_modules/@brajesh31-dev/drstone-field-observations/index.html"
```

Choose a fresh temporary directory each time. Inspect and serve an installed standalone example using its local HTML and matching assets. Remove the known temporary directory when finished if it is not needed. These are illustrated source archives, not public code-only distribution or evidence of registry availability. Do not add a registry token or run a publish command as a substitute.

| Chapter | Existing local manifest name | Short local pack command |
| --- | --- | --- |
| [Field Observations](field-observations/) | `@brajesh31-dev/drstone-field-observations` | `npm pack ./field-observations --offline --ignore-scripts` |
| [Weather Journal](weather-journal/) | `@brajesh31-dev/drstone-weather-journal` | `npm pack ./weather-journal --offline --ignore-scripts` |
| [Cloud Tally](cloud-tally/) | `@brajesh31-dev/drstone-cloud-tally` | `npm pack ./cloud-tally --offline --ignore-scripts` |
| [Direction Card](direction-card/) | `@brajesh31-dev/drstone-direction-card` | `npm pack ./direction-card --offline --ignore-scripts` |
| [Rainfall Mock](rainfall-mock/) | `@brajesh31-dev/drstone-rainfall-mock` | `npm pack ./rainfall-mock --offline --ignore-scripts` |
| [Daylight Cards](daylight-cards/) | `@brajesh31-dev/drstone-daylight-cards` | `npm pack ./daylight-cards --offline --ignore-scripts` |
| [Temperature Slips](temperature-slips/) | `@brajesh31-dev/drstone-temperature-slips` | `npm pack ./temperature-slips --offline --ignore-scripts` |
| [Leaf Sort](leaf-sort/) | `@brajesh31-dev/drstone-leaf-sort` | `npm pack ./leaf-sort --offline --ignore-scripts` |
| [Paper Ruler](paper-ruler/) | `@brajesh31-dev/drstone-paper-ruler` | `npm pack ./paper-ruler --offline --ignore-scripts` |
| [Stone Colors](stone-colors/) | `@brajesh31-dev/drstone-stone-colors` | `npm pack ./stone-colors --offline --ignore-scripts` |
| [Paper Symmetry](paper-symmetry/) | `@brajesh31-dev/drstone-paper-symmetry` | `npm pack ./paper-symmetry --offline --ignore-scripts` |
| [Flower Counts](flower-counts/) | `@brajesh31-dev/drstone-flower-counts` | `npm pack ./flower-counts --offline --ignore-scripts` |
| [Pattern Tally](pattern-tally/) | `@brajesh31-dev/drstone-pattern-tally` | `npm pack ./pattern-tally --offline --ignore-scripts` |
| [Star Map](star-map/) | `@brajesh31-dev/drstone-star-map` | `npm pack ./star-map --offline --ignore-scripts` |
| [Moon Cards](moon-cards/) | `@brajesh31-dev/drstone-moon-cards` | `npm pack ./moon-cards --offline --ignore-scripts` |
| [Shadow Sketch](shadow-sketch/) | `@brajesh31-dev/drstone-shadow-sketch` | `npm pack ./shadow-sketch --offline --ignore-scripts` |
| [Star Token Sort](star-token-sort/) | `@brajesh31-dev/drstone-star-token-sort` | `npm pack ./star-token-sort --offline --ignore-scripts` |
| [Constellation Art](constellation-art/) | `@brajesh31-dev/drstone-constellation-art` | `npm pack ./constellation-art --offline --ignore-scripts` |
| [Calendar Distance](calendar-distance/) | `@brajesh31-dev/drstone-calendar-distance` | `npm pack ./calendar-distance --offline --ignore-scripts` |
| [Number Cards](number-cards/) | `@brajesh31-dev/drstone-number-cards` | `npm pack ./number-cards --offline --ignore-scripts` |
| [Observation Notes](observation-notes/) | `@brajesh31-dev/drstone-observation-notes` | `npm pack ./observation-notes --offline --ignore-scripts` |
| [Study Board](study-board/) | `@brajesh31-dev/drstone-study-board` | `npm pack ./study-board --offline --ignore-scripts` |
| [Pattern Tiles](pattern-tiles/) | `@brajesh31-dev/drstone-pattern-tiles` | `npm pack ./pattern-tiles --offline --ignore-scripts` |
| [Animal Pairs](animal-pairs/) | `@brajesh31-dev/drstone-animal-pairs` | `npm pack ./animal-pairs --offline --ignore-scripts` |
| [Notebook Sequence](notebook-sequence/) | `@brajesh31-dev/drstone-notebook-sequence` | `npm pack ./notebook-sequence --offline --ignore-scripts` |

The short pack commands are source-root examples; use the isolated destination form above to avoid leaving a generated tarball in the project. For the umbrella, use TARGET=. and inspect the local output directory `node_modules/@brajesh31-dev/dr-stone-fan-ui/` within the temporary consumer. No runtime dependency, registry or install lifecycle script is required to use these demos.

## Verification and current evidence

The [Pages workflow](.github/workflows/gallery.yml) installs Playwright 1.56.0 as separate development tooling and the matching Chromium headless shell, then invokes both browser suites. Use the documented test runtime in a temporary location:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

The first two lines of installation can require network access. The static example itself does not need a network call or framework runtime. The separate packaging verification is explicitly offline with install scripts disabled.

For focused diagnosis:

```sh
TEST_ONLY=field-observations,weather-journal \
  PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/test-components.cjs
```

Remove TEST_ONLY for full regression. [tools/test-components.cjs](tools/test-components.cjs) runs all 25 chapters at 930, 390 and 320 pixels, enables reduced motion at 320, decodes the existing illustration, checks initial horizontal overflow and exercises component interactions. It checks page errors and writes temporary screenshots. Observation Notes' current fixture verifies the download filename, not the entire downloaded text. [tools/test-gallery.cjs](tools/test-gallery.cjs) checks the same widths, all 25 cards and images, group/search filtering, embedded live Weather Journal and Field Observations state, iframe height and page/response errors. [tools/verify-all.cjs](tools/verify-all.cjs) fails when either suite fails.

The archive verifier packs and installs all 26 local archives in isolated offline npm consumers. The current workflow assembles the artifact without source manifests/test dependencies, adds SEO metadata on generated HTML only, tests all 26 original illustrations and entry points, then deploys on main after verification. A pull request does not deploy. It does not publish a registry release. Do not infer current security conformance, official measurement accuracy, complete dependency audit, all post-action responsive behavior or cross-browser accessibility from these results.

## Safety, accessibility and privacy boundaries

Use only invented, nonhazardous examples. A count is a count of sample cards, not a biological or environmental reading. Decorative directions, times, stars and moon phases are not real navigational, weather or astronomical data. Do not use any output for actual safety planning, clinical assessment, experimentation, survival decisions or hazardous procedures. This project does not provide laboratory or construction instructions.

The current source uses native labels/controls, textual result strips, and visible focus. Some dynamically generated buttons restore focus after selection, such as Field Observations; others may recreate rows without explicit focus restoration. Not every changing text is a live announcement. Use keyboard operation, inspect the actual focus and verify the result independent of colored artwork. Check reduced motion, contrast and assistive technology separately. The current design is not a claim of complete accessibility conformance.

Local inputs are not shared with a server by the demo. Observation Notes provides a user-triggered local text file; do not enter private information even if a sample is local. Do not represent the local source as a weather app, account-based service or personal journal backup. On a security issue, use [SECURITY.md](SECURITY.md) and preserve confidential details.

## Distribution status

The reviewed baseline had no releases or packages. The 26 original source manifests retain their identity/version and are guarded private against accidental registry publication. The source gallery continues to include original illustrated HTML and artwork; historical source archive verifier intentionally checks those assets. It is not the strict candidate gate.

The separate verified GitHub v0.1.0 strict original-code distribution has 24 eligible controls plus one umbrella. Field Observations is entirely source-only because its CSS directly references a four-part WebP specimen illustration; deletion or replacement of that art reference would change the exact runtime. The other original generic JS/CSS pairs passed exact archive verification. No previous type declarations exist at the baseline; newly authored source documentation/type declarations stay outside the candidate runtime payload.

The 25 verified identities per destination/scope across GitHub organization, personal npm and organization npm total 75 offline verified variants. Public npm staging is deferred. The verified umbrella identity is @brajesh31-dev/dr-stone-fan-ui@0.1.0; individual verified GitHub identities follow the source manifest namespace @brajesh31-dev/drstone-<slug>. All 25 GitHub versions and named releases were verified individually. Public npm variants remain prepared only. See [Package inventory](docs/PACKAGES.md).

A strict archive contains audited exact original JS/CSS and approved code-focused documentation, original MIT license and necessary package metadata only. No HTML, source art, neutral substitute art, example pages, named franchise data beyond required identity, audio/media, new source-side types or other protected material. Consumer provides compatible accessible markup and independent lawful presentation. Once a real verified archive exists, install the actual local tarball in a clean consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

The existing code uses document-level native input/click/change and IIFEs; do not import it as a callable function, exported custom element or documented event API. For installed verification, compare script and CSS HTTP paths and actual bytes against audited source, using separate authorized host fixtures only. Keep source and installed test provenance distinct; no source runtime fallback.

    Source directory -> search / category -> same-origin iframe
                                                    |
                                       native control inputs
                                                    |
                                  local count / list / SVG / CSS
                                                    |
                                     text summary and local file

    Strict archive -> installed original JS/CSS
                                 |
                       compatible consumer DOM
                                 |
                      native interaction assertions

## Developer and governance guides

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Local state, independent document boundary, generic DOM integration |
| [Installation](docs/INSTALLATION.md) | Original source or inspected local candidate, separate consumer markup |
| [Package inventory](docs/PACKAGES.md) | 24 eligible and one held, strict payload and offline archive scope |
| [Testing](docs/TESTING.md) | Source/browser evidence, installed runtime byte provenance and unverified boundaries |
| [Accessibility](docs/ACCESSIBILITY.md) | Keyboard, focus, labels, summaries, motion and responsive assessment |
| [Release](docs/RELEASE.md) | Exact-SHA gates, separate deployment/archive/registry verification and deferred npm staging |
| [Security](SECURITY.md) | Private reports, historical CodeQL coverage gap and safe synthetic reproduction |
| [Privacy](PRIVACY.md) | Local state and explicit Observation Notes download |
| [Notice](NOTICE.md) | Original software license and source illustration exclusions |
| [Support](SUPPORT.md) | Actual reproduction and correct delivery context |

## Troubleshooting

- If the gallery has missing styles or cards, serve the source root over loopback, verify relative gallery.css and gallery.js paths and check the browser's actual error.
- If a standalone image is missing, retain the chapter's matching assets folder; do not substitute unverified franchise art.
- If the selection seems unchanged, inspect the actual native input and displayed result or chart; a static illustration is not the response.
- If a filter hides a card, clear the term and choose All; filtering doesn't edit the selected chapter's model.
- If a derived value is unexpected, inspect the actual source limits. For example Field Observations rejects non-whole counts outside 1–20, while Daylight Cards does not treat a sunset earlier than sunrise as next day.
- If a runtime installer fails, report the exact unavailable verification and use the normal authorized hosted gate rather than call it a pass.
- If a local archive attempts a registry lookup, stop and confirm the archive path, offline and ignore-scripts flags. Do not substitute a guessed public package version.

## Contribution and rights

Read [CONTRIBUTING.md](CONTRIBUTING.md), [DESIGN.md](DESIGN.md), [SECURITY.md](SECURITY.md) and the root [LICENSE](LICENSE). Submit changes that solve a real problem, preserve original descriptions and rights notices, and validate the actual interaction. This is an unofficial, non-endorsed fan project. MIT applies to original software only; fan artwork and underlying series, character and trademark rights remain separate. Do not copy official frames or substitute unverified material. No new art, real-world scientific procedure or outside data source is required to use these source examples. See [NOTICE](NOTICE.md), [Privacy](PRIVACY.md), and [Support](SUPPORT.md).

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases with all 75 exact matching release attachments. 50 public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded successfully.

    npm install @brajesh31-dev/dr-stone-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
