# Palette's Journal - UX and Accessibility learnings

## 2025-03-03 - Accessible Pagination Controls
**Learning:** Icon-only navigation triggers in pagination components (such as previous/next buttons) lack screen reader accessibility when they contain SVG elements without text. Similarly, page numbers need precise focus state descriptions and current-state markers like `aria-current="page"` to let screen reader users know where they are in the dataset context.
**Action:** Always provide explicit, translated-friendly `aria-label` tags to previous, next, and individual page buttons, and apply `aria-current="page"` to the active page button.
