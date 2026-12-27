# Study Board: visual system and customization

[Stylesheet](../study-board.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three equal minmax columns with compact 11px wrapped buttons, actual labels and column headings. Test mobile legibility, target sizes and focus; do not treat existing dimensions as accessibility certification.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four original toy activity labels start in columns Planned(two), Drawing(one), Finished(one). Clicking enabled task increments its stage by one, retaining fixed original array ordering within each column; finished buttons disabled. Each successful move snapshots whole array. Undo restores preceding full array; Reset returns exact initial sample and clears history. No real project management or scientific instruction.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
