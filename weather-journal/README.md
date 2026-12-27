# Weather Journal

![Original fan-inspired decorative folio illustration](assets/weather-journal.webp)

Record fictional daily weather observations, count categories and remove entries.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private object uses native day label as key and chosen Sunny/Cloudy/Rainy symbol category as value. Record inserts or replaces that day; count unique days, not actions. Cards enumerate object insertion order, not weekday sort. Remove deletes day key. No actual date, forecast, location, weather service or persistent journal.

## Worked interaction

Record default Monday Sunny. Select Tuesday and Cloudy, record again for2 DAYS. Pick Monday Rainy and Record: count remains2 and Monday text updates. Remove Tuesday leaves1 day. Reload clears sample.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](weather-journal.js), [stylesheet](weather-journal.css) and its source illustration path. This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/drstone-weather-journal@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/drstone-weather-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
