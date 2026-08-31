## 2025-05-18 - Icon-Only Pagination Button Accessibility
**Learning:** Shared pagination components using icon-only buttons (such as ChevronLeftIcon and ChevronRightIcon) lack accessible names when missing `aria-label` attributes, making table navigation unintuitive and inaccessible for screen reader users.
**Action:** Always include explicit `aria-label="Previous page"` and `aria-label="Next page"` on icon-only pagination triggers across reusable UI components.
