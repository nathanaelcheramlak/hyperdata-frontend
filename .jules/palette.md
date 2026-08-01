# Palette UX and Accessibility Journal

This journal records critical UX and accessibility learnings, insights, and actions taken while developing and enhancing the Hyperdata platform interface.

## 2025-03-03 - Accessible Navigation and Layout Toggles
**Learning:** Core application navigation components (such as TopBar and Sidebar) frequently rely on pure icons (e.g., Lucide's `Menu`, `ArrowLeft`, `Bell`, and user profile pictures) inside `<button>` elements without accessible text, leaving screen reader users without context of their action. These need specific ARIA attributes (`aria-label`, `aria-haspopup`, `aria-expanded`) to be fully discoverable and usable.
**Action:** Always verify that layout controls and buttons enclosing pure icons or avatar images specify descriptive `aria-label` attributes and state indications (`aria-expanded`) to provide seamless keyboard/screen-reader navigation.
