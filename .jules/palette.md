## 2025-02-18 - Pagination Controls Accessibility
**Learning:** Icon-only navigation buttons and pagination controls require explicit `aria-label` and `aria-current` attributes to ensure screen reader users receive full contextual feedback for pagination state and actions.
**Action:** Always include `aria-label="Previous page"`, `aria-label="Next page"`, `aria-label="Select page size"`, and `aria-current="page"` on pagination controls.
