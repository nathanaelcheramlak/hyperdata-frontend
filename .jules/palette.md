## 2025-02-15 - Pagination Icon-Only Buttons Missing Accessibility Attributes
**Learning:** In highly componentized Tailwind and React-based dashboards, generic UI wrappers like `Button` are often reused for icon-only actions (such as Chevron arrows in PaginationControls) without passing down text descriptions. This makes these crucial navigation controls completely unlabelled for screen readers, leading to poor keyboard navigation and failing basic a11y checks.
**Action:** Always ensure that icon-only interactive controls (buttons, links, icon-only triggers) are accompanied by a descriptive `aria-label` property or contain an accessible screen-reader-only `<span>` containing text description.

## 2025-02-15 - Radix UI Dialog Content Elements Accessibility requirements
**Learning:** Radix UI Dialog components require a DialogTitle to satisfy accessibility standards and screen reader constraints. Omitting it leads to console warning noise and poor screen reader navigation.
**Action:** Always include a `DialogTitle` component within Radix UI Dialogs. If the design does not require a visual title, use Tailwind's `sr-only` class to keep it visually hidden while still accessible to assistive technologies.
