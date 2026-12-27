
# Testing and actual evidence

The baseline source suite uses Playwright 1.56.0 development tooling; runtime pages have no npm dependencies. Install the separate browser tooling only via authorized normal process, and distinguish downloader availability from actual test result. Source use does not require a browser testing dependency.

With installed local Playwright and Chromium:

    node tools/verify-all.cjs

Or selected native source tests:

    TEST_ONLY=weather-journal,calendar-distance node tools/test-components.cjs

Use PLAYWRIGHT_MODULE if needed, matching the existing source instructions. The source runner defines 25 scenarios at 930, 390 and 320 CSS px (75 cases), plus gallery at three widths (78 total). It decodes illustration, checks initial horizontal overflow, page errors and screenshot writing. At 320 reduced motion is enabled. Gallery suite tests 25 cards and decoded images, category Weather & data count seven, search Weather Journal result one, source iframe native actions, zero-match search, restore all and preview fit.

The existing [source archive verifier](../tools/verify-pack.sh) packs each private source component+umbrella in a separate local cache and installs explicit offline tarballs, no lifecycle scripts, checks HTML/JS/CSS and art. It is an illustrated source-shape check, separate from strict code-only candidate verification. Tests count defined scenarios, not verified new source SHA unless run.

## Native behavior and boundary checks

- Field Observations: keyboard specimen choice restores focus, bounded count and filter chart derive actual totals; Undo accepted append. Source-only in strict candidate.
- Weather Journal: same day replacement vs new day count; remove restores displayed number.
- Daylight Cards: valid interval arithmetic, earlier sunset rejected, equal times zero; no real date/location predictions.
- Pattern Tally: sample glyph count and category amounts; Paper Symmetry mirrors cell state and undo.
- Star Map: repeat decorative connection must not duplicate line; Undo removes. Calendar Distance counts leap-day interval and direction of date order.
- Notebook Sequence: invalid order TRY AGAIN then reordering to CORRECT. Animal Pairs: matching, unmatched hide and reset tested separately if supported.
- Observation Notes: existing fixture asserts local filename field-notes.txt, not entirety of contents. Stronger regression should inspect synthetic exact text and ensure no upload; do not claim that old test covers bytes.

See [worked chapter examples](../README.md#worked-chapter-examples). Use only fictional safe inputs, not real weather, scientific, medical, navigation or hazardous examples.

## Strict candidate archive and browser evidence

24 eligible native JS/CSS pairs + umbrella, 25 per scope/destination (75 candidate archives only if actually built). Exclude Field Observations entirely (fixed CSS WebP). Check exact tar entries, identities, source byte equality, export resolution and lack of HTML/art/neutral replacements/examples/media/new source-side types. Install each exact tarball offline in isolated consumer. Actual installed browser tests must load exact installed file paths, verify response bytes and native states separately for individual/umbrella forms. Source markup/art used as detached authorized local fixture only; no source script/style fallback. No claim installed verification from merely inspecting manifest or source screenshot.

## Verification reporting

Historical Pages run 51374105425 verified/deployed predecessor 2615dfc; historical CodeQL setup had JavaScript/TypeScript coverage gap. These are not current results. Distinguish managed browser download, actual source and installed browser, static checks, offline archive, hosted Pages, security alert/advisory scan and registry visibility. Record source SHA, actual browser/tool version, tested command, count, result, date and unverified conditions. Do not claim accessibility certification. See [Accessibility](ACCESSIBILITY.md) and [Release](RELEASE.md).

## Recorded CI evidence

[Source contracts](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/52053966139): 75 browser cases, 312 actions, 483 assertions and strict TypeScript declarations. [Installed archives](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/52053966195): 144 browser cases across individual and umbrella, 288 actual response-byte checks. [Pages](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/52053966147) and [full CodeQL setup](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/52054094069) passed.
