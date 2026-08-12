# Palette's Journal - UX & Accessibility

## 2026-07-21 - Accessible Icon-only Pagination Buttons
**Learning:** Icon-only buttons (like the left/right chevron buttons used in paginations) without explicit text labels are invisible/unreadable to screen readers and lack clear visual hints for disabled states unless properly handled with ARIA attributes.
**Action:** Always add `aria-label="Previous page"` and `aria-label="Next page"` to icon-only pagination button components to ensure screen reader accessibility.
