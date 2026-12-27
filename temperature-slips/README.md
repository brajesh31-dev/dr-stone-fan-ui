# Temperature Slips

![Original fan-inspired decorative folio illustration](assets/temperature-slips.webp)

Sort invented daily temperature numbers and calculate minimum, maximum and range.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Initial local array [12,24,16], rendered sorted numeric ascending copy. Add reads numeric field, accepts finite values −20…50 including decimals; native field blank coerces zero. Undo removes last underlying insertion, not last sorted entry, including original baseline entries until empty. Result reports min/max/difference, or No readings. These are fictional notebook numbers only, not temperature measurement or safety guidance.

## Worked interaction

Initial Min12 · Max24 · Range12. Add18, same range and four cards. Add30, Max30 and Range18. Undo returns Max24 and Range12. Further Undo removes most recent insertion regardless of sorted position. Reload initial sample.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](temperature-slips.js), [stylesheet](temperature-slips.css) and its source illustration path. This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/drstone-temperature-slips@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/drstone-temperature-slips@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
