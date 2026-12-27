# Paper Symmetry

![Original fan-inspired decorative folio illustration](assets/paper-symmetry.webp)

Draw a fictional paper-grid symmetry study with optional horizontal reflection and undo.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private array of25 colors, initially all #fff8e7. Selecting a shade then activating a square records array snapshot and paints selected square. Mirror checked paints horizontally reflected column in same row; center column maps to itself. Summary counts non-base colors. Undo restores prior array; Clear records snapshot then sets all base, retaining selected shade/mirror.

## Worked interaction

Click Square1 with mirror enabled: two shaded. Click center Square3: three shaded. Toggle Mirror off and click Square6: four shaded. Undo returns3. Clear gives0; Undo restores3.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-symmetry.js), [stylesheet](paper-symmetry.css) and its source illustration path. This is a fictional independent notebook observation interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/drstone-paper-symmetry@0.1.0`. The verified code-only GitHub v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release are verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/drstone-paper-symmetry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only with compatible independently authorized host markup. Artwork, HTML, and new source-only declarations are excluded. Public npm submission remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
