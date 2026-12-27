# Pattern Tiles: visual system and customization

[Stylesheet](../pattern-tiles.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column target and board grids; target static spans, square tile controls with 25px symbols. Preserve distinct target and editable board and text correctness count; avoid implying correctness from decorative color alone.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed six-symbol target circle diamond triangle repeated twice. Private six slots start empty; selected symbol is assigned on tile activation. Summary counts exact index matches. Every tile activation pushes prior array even for no-op. Undo restores preceding edit; Reset clears slots and history, with selected symbol unchanged.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
