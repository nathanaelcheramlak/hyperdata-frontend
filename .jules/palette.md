## 2025-02-26 - Icon-Only Pagination Button Accessibility
**Learning:** Custom pagination components across the codebase render `ChevronLeftIcon` and `ChevronRightIcon` inside icon-only `Button` elements without text children or `aria-label` attributes, rendering them inaccessible to screen readers.
**Action:** When implementing or updating pagination controllers and data tables, ensure previous/next icon buttons always include explicit `aria-label` attributes (`aria-label="Previous page"` and `aria-label="Next page"`).
