# Stone Colors: visual system and customization

[Stylesheet](../stone-colors.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Flex-wrap spans36×27 with irregular border radius and three inline colors in paper panel. Text total/counts convey model. Review contrast and wrap at narrow widths without changing color semantics.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Three integer range counts0–10; draws one decorative span per selected count in gray, ochre and green order. Total is sum. Summary individually rounds each count/total×100; all-zero model displays 0% / 0% / 0%. Default3,4,2 gives9 illustrated stones and 33% / 44% / 22%. No material identification or real sampling.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
