# Paper Symmetry: visual system and customization

[Stylesheet](../paper-symmetry.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Five-column grid, gap3px, square buttons with one dot and inline background; pale dot may have limited contrast against arbitrary colors. Preserve native names/focus and review visible selected shade. No physical craft instructions.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private array of25 colors, initially all #fff8e7. Selecting a shade then activating a square records array snapshot and paints selected square. Mirror checked paints horizontally reflected column in same row; center column maps to itself. Summary counts non-base colors. Undo restores prior array; Clear records snapshot then sets all base, retaining selected shade/mirror.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
