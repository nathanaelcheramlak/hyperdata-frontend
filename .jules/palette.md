# Palette's UX & Accessibility Journal

## 2025-03-04 - Screen Reader & Keyboard Focus Consistency
**Learning:** Standard icon-only buttons (such as password toggles, hamburger menus, and custom icon triggers) must always provide descriptive, stateful `aria-label` or `title` attributes so screen readers can properly translate the current action. Furthermore, interactive controls need explicit `focus-visible` styling rather than generic outline-none options to preserve keyboard navigation clarity.
**Action:** Always add stateful ARIA tags to custom show/hide actions and apply custom focus ring utility classes when disabling standard outlines.
