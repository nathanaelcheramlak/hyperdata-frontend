# Palette's UX & Accessibility Journal

## 2025-05-18 - Icon-Only Pagination & Page State Accessibility
**Learning:** Icon-only navigation buttons in pagination controls (like previous/next chevron buttons) require explicit `aria-label` attributes to be accessible to screen readers. Furthermore, interactive page number controls require `aria-current="page"` on the currently active page to communicate navigation state clearly to assistive technologies.
**Action:** Always verify icon-only pagination controls include descriptive `aria-label` attributes and assign `aria-current="page"` to the active page button when implementing custom pagination helpers.
