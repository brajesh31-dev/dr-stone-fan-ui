# Shadow Sketch: visual system and customization

[Stylesheet](../shadow-sketch.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three card meters show labels and chosen values; moss accent with native progress. Keep text distinct from color and visible at narrow widths. Decorative visual only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three hand-entered fictional range values0–20 default12,4,15. Each creates labelled card with numeric value and progress max20; difference=max minus min. No actual shadow geometry, solar position, date, location, time calculation or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
