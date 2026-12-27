# Pattern Tally: visual system and customization

[Stylesheet](../pattern-tally.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square symbol grid, green on pale panels with thin outline, 24px glyphs. Preserve wrap and count result as independent text; no physical sample or real measurements.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Selected sample size4–24 and scheme A two symbols or B three symbols. Array is deterministic cycling sequence from index0, not random distribution. Each span contains one symbol; result counts occurrences in selected scheme order. Default12 with two shapes gives six circles/six hearts.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
