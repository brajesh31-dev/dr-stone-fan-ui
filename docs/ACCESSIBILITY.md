
# Accessibility review

Native labels, buttons, inputs/selects, ranges, checkboxes, text outputs, SVG aria labels and visible focus rules provide a usable baseline. Existing source uses responsive columns and reduced-motion CSS, and gallery preview scroll reflects motion preference. These conventions plus browser regression are not a formal accessibility conformance claim.

## Keyboard and focus

Tab through source gallery search/category filters, Try chapter and standalone link. Test Enter/Space buttons, arrow keys for ranges/selects and ordinary text/date editing. Try chapter focuses the preview title and iframe has meaningful title; check entering/exiting iframe with keyboard. Field Observations explicitly restores focus to regenerated selected specimen button. Other rendered lists or grids may replace focused descendants; inspect focus destination for Weather Journal removal, Paper Symmetry cell activation, Pattern Tiles, Animal Pairs, Study Board and Notebook Sequence reorder. A passing pointer test does not prove keyboard usability.

Read actual summary and state alongside input. Selected motif, pressed buttons and unavailable actions should have understandable labels and native/ARIA state. Numeric totals, dates, counts, matches, and error text convey state independently of hue. Existing #status role=status where present should be exercised, but not every changing summary is necessarily live; verify screen-reader announcements manually. Use text output for decorative compass, color counts and moon phases; not a real navigation or astronomical instruction.

## Responsive and visual

At 930, 390, 320px verify overflow and actual post-interaction layout, not only initial page. Check 200% zoom, long synthetic note text and touch targets. Existing source fixture checks initial overflow and image decode; manual contrast and device checks are separate. Check muted moss/terracotta labels against warm paper, focus outline, disabled and selected state, and visual chart labels. With reduced motion, ensure operation remains understandable and transitions do not move focus unexpectedly.

Illustrations are supporting context. They must not be the sole source of instructions. Strict candidate excludes artwork and all HTML while retaining eligible original JS/CSS. Host must supply semantic labels, matching IDs and native compatible markup in a separate document; separately assess contrast, keyboard and announcements. Field Observations remains source-only due to art coupling.

Report exact chapter, SHA/browser/assistive technology, viewport, keyboard steps, expected and observed focus/state. Use fictional data, not real observation records. See [Testing](TESTING.md) and [Support](../SUPPORT.md).
