# Temperature Slips: visual system and customization

[Stylesheet](../temperature-slips.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Cards show values suffixed mock units and text range as .display, moss accent. Preserve numeric text and sorted list; do not infer real readings from color, illustration or title.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Initial local array [12,24,16], rendered sorted numeric ascending copy. Add reads numeric field, accepts finite values −20…50 including decimals; native field blank coerces zero. Undo removes last underlying insertion, not last sorted entry, including original baseline entries until empty. Result reports min/max/difference, or No readings. These are fictional notebook numbers only, not temperature measurement or safety guidance.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
