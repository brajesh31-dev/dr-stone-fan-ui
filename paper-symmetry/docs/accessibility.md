# Paper Symmetry: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated native buttons have accessible name Square N only, so the current shade is not in the label. Count represents aggregate not individual hue. Every redraw replaces buttons without explicit focus restoration. Native shade select, Mirror checkbox and Undo/Clear persist. Manual focus/hue review is necessary.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Mirror only affects future paint; selecting a shade or toggling mirror does not recolor existing array. Same-color/no-op click still records history; clear on empty also records history. Undo relies on disabled guard at empty and restores colors only, not selected shade/mirror. Decorative symmetry, not material process.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
