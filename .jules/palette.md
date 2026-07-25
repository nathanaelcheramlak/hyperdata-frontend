## 2026-07-25 - [Accessible Layout Navigation Buttons]
**Learning:** Global layout elements like sidebar collapse toggles, notification bells, and profile dropdowns are frequently styled as visual-only icons, rendering them completely inaccessible to screen reader users unless explicit ARIA attributes are used.
**Action:** Always add descriptive `aria-label` attributes to icon-only buttons in global navigation wrappers, and bind dynamic states like modal/dropdown visibility using `aria-expanded` and `aria-haspopup="menu"`.
