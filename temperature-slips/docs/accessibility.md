# Temperature Slips: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled numeric field and Add/Undo. Existing slips are static cards; buttons persist and Undo disabled when array empty. Result indicates model, not #summary. Keyboard and native number handling differ by browser. No audio, advice or data export.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Invalid numeric returns silently, preserving existing cards/result. Blank becomes zero and can be added; unlike integer-only calculations decimal is accepted. Undo can remove initial values, so reload if baseline required. Raw Undo callback relies on native guard. No real temperature units or calibration.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
