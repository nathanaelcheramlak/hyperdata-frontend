# Palette's UX/Accessibility Journal

## 2025-03-01 - Pagination Accessibility
**Learning:** Icon-only navigation buttons and unlabelled numeric buttons in pagination controls are completely silent to screen readers, violating WCAG 2.1 guidelines. Standard controls like ChevronLeftIcon and ChevronRightIcon need explicit ARIA labels. Additionally, screen readers need to know which page is currently active, which is achieved by setting the `aria-current="page"` attribute on the active button.
**Action:** Always provide descriptive `aria-label` tags for previous/next icons and numeric pagination buttons, and mark active states with `aria-current="page"` to ensure screen readers can navigate and read the UI correctly.
