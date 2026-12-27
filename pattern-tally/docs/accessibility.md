# Pattern Tally: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled range and select, static generated spans; textual shape counts in result. Inputs persist across redraw. Low-level symbol glyph rendering may differ by fonts/readers; inspect readable output. No audio or animated score.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Uneven remainder is assigned to earliest cycle positions, not randomness or probability. Summary counts sample size regardless of pattern choice. Native range constraints only. No scientific sampling, data source, experiment or statistical inference.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
