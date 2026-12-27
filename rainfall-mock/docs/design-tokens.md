# Rainfall Mock: visual system and customization

[Stylesheet](../rainfall-mock.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four static card meters with max20, text day labels and moss-tone accent. Preserve count text even when progress styles change, and responsive stack. No geographic data, real graph or calibration.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four manually chosen native range values0–20, default5,8,3,4. Renderer creates one card and native progress per input, max20, with numeric day text. Total is sum and average sum/4 formatted one decimal. These are invented numeric notebook slots, not real rainfall amounts, measured data or forecast.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
