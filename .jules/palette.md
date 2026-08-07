## 2025-01-24 - Accessible Pagination Controls
**Learning:** Icon-only navigation buttons in custom pagination components (e.g., ChevronLeft, ChevronRight) are completely opaque to screen readers without descriptive ARIA labels, creating critical accessibility barriers.
**Action:** Always provide explicit, localized `aria-label` properties ("Previous page", "Next page") on icon-only interactive controls to guarantee keyboard navigation is intuitive and standard-compliant.
