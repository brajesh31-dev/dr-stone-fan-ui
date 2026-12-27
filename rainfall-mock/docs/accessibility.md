# Rainfall Mock: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Labelled ranges support keyboard steps; each card includes actual sample value and progress representation. Input nodes retain focus when cards redraw. #summary and status remain unchanged. Use numeric total/average rather than meter alone.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native bounds expected; code reads values directly without independent validation. Average always divides fixed4 even if zeros. Rounded text not a separate data ledger. This is fictional arithmetic, no weather prediction or hazard guidance, no export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
