# Study Board

![Original fan-inspired decorative folio illustration](assets/study-board.webp)

Move fictional nonhazardous classroom research tasks through planned, drawing and finished stages; undo.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Four original toy activity labels start in columns Planned(two), Drawing(one), Finished(one). Clicking enabled task increments its stage by one, retaining fixed original array ordering within each column; finished buttons disabled. Each successful move snapshots whole array. Undo restores preceding full array; Reset returns exact initial sample and clears history. No real project management or scientific instruction.

## Worked interaction

Click first Planned task Leaf shapes once moves it to Drawing. Click same task again moves it to Finished, count2/4. Undo returns it to Drawing and count1/4. Reset restores two Planned, one Drawing, one Finished and disables Undo.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](study-board.js), [stylesheet](study-board.css) and its source illustration path. This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/drstone-study-board@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/drstone-study-board@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
