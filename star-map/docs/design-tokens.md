# Star Map: visual system and customization

[Stylesheet](../star-map.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Decorative dark #384f47 sky with double border, original line color and pale dots; SVG viewBox280×200. Text label count and numbered selects separate from geometry. No physical sky coordinates, instrument or rendering export.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Five fixed decorative points in an abstract SVG viewBox. Connect reads native from/to labels1–5, converts to zero-based indices, sorts pair, rejects equal endpoints or duplicate undirected edge. Accepted pair appended; Undo pops most recent. Draw lines then all five dots and text labels. No actual stars, coordinates, sky tracking, navigation or scientific calculation.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
