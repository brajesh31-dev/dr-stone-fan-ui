# Star Token Sort: visual system and customization

[Stylesheet](../star-token-sort.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card stack shows decorative star glyph plus text; moss accent. Preserve label alongside glyph and count; avoid reading decorative color as scientific information.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed fictional labels with color and points. Filter All/Gold/Blue then sort by localeCompare on label or ascending numeric points. Original list held unchanged; filtering produces sortable copy. Summary counts visible tokens. North/East/West/South are decorative names, not coordinates, directions or navigation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
