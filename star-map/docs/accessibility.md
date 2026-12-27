# Star Map: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native from/to selects and buttons, SVG decorative name, numbered labels and total lines. Invalid equal or duplicate attempts silently preserve state; no status change. Undo native disabled at empty. Persistent controls keep focus; SVG static.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Edges undirected and unique; choosing equal endpoints is no-op. Pair canonical sort works for existing one-digit indices only. There is no route finding, shortest path, astronomy or location inference. No download or actual star data.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
