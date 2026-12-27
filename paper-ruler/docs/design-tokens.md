# Paper Ruler: visual system and customization

[Stylesheet](../paper-ruler.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Fixed 300×100 SVG viewBox and decorative ochre/moss ruler with two color markers, supported by text difference. The CSS generic SVG presentation adapts to viewport. Preserve labels and visible range focus; no image or measurement generation in audit.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native range markers A and B each have value0–20; output absolute difference. SVG is rebuilt with one fixed rectangular ruler, 21 decorative tick marks, five numeric labels and two marker lines. Positions are local geometric coordinates only, not a real measuring instrument. Initial4 and15 produce11 mock units apart.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
