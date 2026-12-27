# Contributing to the unofficial Dr. Stone field notebook

Thank you for improving a small, independent UI collection for fictional nonhazardous observations, decorative paper studies and safe arithmetic demonstrations. Start with a meaningful improvement to an existing control or its documentation. Do not add placeholder files, duplicate controls or unrelated features simply to increase the number of commits or paths.

## Before making a change

This repository is not an official anime product, laboratory system, weather platform, medical tool, navigation aid or survival manual. Keep all examples fictional and local. Paper Ruler compares abstract marker positions; Direction Card rotates a decorative illustration; Shadow Sketch compares invented drawn lengths; none should be adapted into instructions for real outdoor or hazardous work.

Read the [root guide](README.md), [design notes](DESIGN.md), existing chapter guide and original [LICENSE](LICENSE). Decide which actual problem the contribution addresses: an input boundary, derived data, native keyboard behavior, focus loss, visual layout, misleading wording, safe text rendering, a broken link, packaging verification or test coverage. Test the implemented entry point, not only the image or a screenshot. For suspected security vulnerabilities follow [SECURITY.md](SECURITY.md) and use a verified private reporting route.

The current source is static HTML, CSS and JavaScript. Each of the 25 chapters has its own directory with a matching HTML document, CSS, script, illustrative asset, README, manifest and license. Its script uses document-scoped IDs and a local closure. Do not copy multiple standalone documents into one DOM and call that a reusable component API; a separate document is the current isolation boundary. A genuinely new architecture would require distinct design and test coverage.

## Run and inspect the project

From a clone or source checkout, serve the repository root locally:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. Search the gallery, use the category filters, select a chapter and compare the embedded preview with its standalone link. Keep the demo and its matching WebP assets together, use only invented sample inputs, and stop the local server when finished.

For a standalone component, serve its own folder or use the matching path from the root server. For example, `http://127.0.0.1:8000/field-observations/`. The runtime does not require a Node install or framework build. Playwright is development verification only.

## Design and interaction expectations

The motif is a moss and terracotta field notebook, with natural paper, ink rules, a contextual illustration and an actual local model. An attractive illustration is not evidence that an input or state transition works. Keep real native controls, meaningful output, accessible names and visible focus. Do not use color as the only way to distinguish a result. Keep art as a contextual asset separate from the data state.

For Field Observations, specimen selection redraws the buttons and restores focus to the selected one; a recorded count derives from the selected plot and whole-number range. Preserve the distinction between the visible filtered chart and total entries in the private model. For Weather Journal, the current days tally must follow local entries, not the picture. For Star Map, a duplicate connection must not increase the line count. For Calendar Distance, UTC date arithmetic handles the direction and magnitude of invented date differences; it is not a time-zone appointment service. For Observation Notes, use literal text and a local user-triggered export. For Animal Pairs, handle matched, revealed and hidden cards as different states.

When changing a chapter, inspect the native values, displayed result, keyboard operation and independent document state. A minimal input, upper boundary, empty or invalid value, repeat activation or undo can matter. Do not invent an undo action where none exists. A rejected input should not silently change previously accepted data. A known limitation may be documented and separately improved rather than hidden.

Keep the shared visual family recognizable without assuming a central token library or all pages have identical CSS overrides. Test 930, 390 and 320px. Check the actual component's own style when altering layout, focus, wrapping or reduced motion. Any additional motion should communicate existing local state and be understandable if motion is disabled. No audio or external content is necessary for the current UI.

## Testing and evidence

The checked-in [gallery workflow](.github/workflows/gallery.yml) installs its own pinned Playwright 1.56.0 development browser runtime. To reproduce the normal verification locally from a source checkout, use a separate temporary folder:

```sh
BROWSER_TMP="$(mktemp -d)"
npm install --prefix "$BROWSER_TMP" --ignore-scripts --no-audit --no-fund playwright@1.56.0
"$BROWSER_TMP/node_modules/.bin/playwright" install --only-shell chromium
PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/verify-all.cjs
bash tools/verify-pack.sh
```

Installing the development runtime can require network access; it is not part of running the static UI itself. If an installation or browser launch is unavailable, record that as an unavailable check and use the normal authorized verification process. Do not say a browser test passed when it has not run.

Use the existing focused chapter selector when developing a fix:

```sh
TEST_ONLY=field-observations,weather-journal \
  PLAYWRIGHT_MODULE="$BROWSER_TMP/node_modules/playwright" node tools/test-components.cjs
```

Remove TEST_ONLY for final regression. [test-components.cjs](tools/test-components.cjs) runs the 25 chapter interactions at the three defined widths, reduced motion at 320, with illustration decode, initial horizontal overflow and page error checks. [test-gallery.cjs](tools/test-gallery.cjs) exercises card counts, image decoding, category and search, live preview switching, Weather Journal and Field Observations, iframe fit and page/response errors. [verify-all.cjs](tools/verify-all.cjs) fails if a program fails. [verify-pack.sh](tools/verify-pack.sh) performs 26 clean offline local archive interactions (one umbrella plus 25 chapters) in isolated temporary consumers, with scripts disabled and expected source/art files checked. The workflow additionally checks the 26 HTML and 26 WebP gallery entries before publishing Pages on main.

A useful regression tests the real input and actual output independently. For example, updating the heart-leaf count from a fictional plot should change the chart and summary; a picture of a leaf is not a test. The current browser suite is a Chromium sample, not a proof for every browser, assistive technology, input combination, post-interaction layout or current dependency advisory.

At the reviewed revision [2615dfc](https://github.com/brajesh31-dev/dr-stone-fan-ui/commit/2615dfca357bfc95d5426bc3943f5e99dce79bc5), [Pages run 51374105425](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/51374105425) passed both job stages. The historical CodeQL Setup run succeeded overall, but its JavaScript/TypeScript analysis job failed; the Actions analysis and configuration job succeeded. See the [security policy](SECURITY.md) for scoped evidence and reporting. Do not present this historical result as a current clean vulnerability scan.

## Documentation and local packages

Keep the component name and actual behavior in its README. Include the native input types, bounds and defaults only if verified; a practical fictional example; expected rendered text or state; keyboard behavior; actual limitations; and the local entry point. A document should not describe unsupported APIs, persistence, real-world data or release availability. Check relative links against real source and preserve existing notices.

The existing local component archives are version 0.1.0, contain their HTML/CSS/JS and illustrative assets, and have no runtime dependencies. The umbrella's file list is also used to assemble the current Pages site. Do not change the package files or deployment workflow merely to edit documentation. Do not publish an archive, add registry credentials or present a package name as a public install URL. A local check installs a tarball generated inside an isolated temporary directory, not a registry version.

MIT is for original software only. The anime series, character and trademark rights and fan illustration rights are not granted by this repository. Use only the contributor's legitimately usable new code and independently reviewed artwork if an asset change is genuinely required. Never replace an illustration with a downloaded official frame, franchise logo or unverified copy. Respect the source's unofficial, non-endorsed status.

## Submitting and reviewing work

For an ordinary issue, describe the exact slug, revision, reproduction, expected and actual result, browser/viewport, and relevant evidence. Use fictional data and avoid private details. For ordinary external contributions, use the normal repository review process and do not assume approval. For maintainer source updates follow the repository owner's one meaningful file/path per commit practice, preserve main as the sole maintained branch, and keep every commit independently understandable. Do not create empty, cosmetic or duplicate commits.

Before requesting review:

- Confirm the change addresses its stated issue, avoids unrelated scope and preserves old assertions.
- Check actual browser behavior where needed; include unsupported conditions and unavailable tests.
- Inspect text output, event handlers and state boundaries, not only the rendered skin.
- Verify no private values, credentials, remote dependencies or invented personal details were introduced.
- Preserve source licensing, original-user attribution, existing protection settings and the gallery's expected file counts.
- For documentation, verify examples and commands against current source, not older package or release assumptions.

A reviewer should check the real diff, test impact and authoring rights before accepting a contribution. If tests fail, diagnose the underlying defect rather than weakening a genuine assertion or skipping an unavailable gate. A successful test concerns the exact revision and configuration, not a guarantee of future behavior.

## Strict candidate review

Keep the illustrated source manifests private and original artwork unchanged. Proposed strict v0.1.0 has 24 eligible generic original JS/CSS pairs and an umbrella, with only approved code-focused docs/license/metadata. Exclude all HTML, art or neutral replacements, examples, named franchise data beyond package identity, new source-side types and media/audio. Field Observations is source-only because its CSS depends on the existing illustration; do not alter source for eligibility. Public npm staging remains deferred.

For package work, distinguish historical illustrated local archive verification from strict archive validation and actual installed browser provenance. Use specific candidate identity, digest, exact original code byte comparison and no source runtime fallback. A source browser pass or offline archive alone does not establish package publication. For a proposed code change, test local boundary values and reversible state (e.g., a repeated decorative star segment should not duplicate, a rejected date/time should not pretend to calculate real-world observation). Keep all values synthetic and do not introduce real predictions, scientific procedures, harmful guidance or external actions. See [Package inventory](docs/PACKAGES.md) and [Testing](docs/TESTING.md).
