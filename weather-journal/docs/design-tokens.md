# Weather Journal: visual system and customization

[Stylesheet](../weather-journal.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper card stack conveys day and label with decorative symbol. Preserve category text, Remove label, responsive layout and focus visibility; no weather-generated graphics or actual location.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private object uses native day label as key and chosen Sunny/Cloudy/Rainy symbol category as value. Record inserts or replaces that day; count unique days, not actions. Cards enumerate object insertion order, not weekday sort. Remove deletes day key. No actual date, forecast, location, weather service or persistent journal.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
