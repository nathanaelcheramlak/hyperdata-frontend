## 2025-02-15 - Accessible Pagination Controllers
**Learning:** Reusable navigation or layout components containing only Chevron icons must feature explicit ARIA labels to maintain screen reader compatibility. Without them, screen readers cannot identify the triggers' purposes, rendering critical list navigation unusable.
**Action:** Always provide descriptive `aria-label` properties on icon-only control buttons within custom table and page pagination wrappers.
