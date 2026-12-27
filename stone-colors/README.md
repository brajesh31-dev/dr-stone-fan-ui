# Stone Colors

![Original fan-inspired decorative folio illustration](assets/stone-colors.webp)

Count fictional illustrated stones by three color groups and display live proportions.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Three integer range counts0–10; draws one decorative span per selected count in gray, ochre and green order. Total is sum. Summary individually rounds each count/total×100; all-zero model displays 0% / 0% / 0%. Default3,4,2 gives9 illustrated stones and 33% / 44% / 22%. No material identification or real sampling.

## Worked interaction

Set gray4 for10 total, 40% / 40% / 20%. Set ochre0 and green0 for4 total, 100% / 0% / 0%. Set gray0 for all zero. Reload sample.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](stone-colors.js), [stylesheet](stone-colors.css) and its source illustration path. This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/drstone-stone-colors@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/drstone-stone-colors@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
