# Palette's Journal - Critical UX & Accessibility Learnings

This journal documents critical, non-obvious UX and accessibility insights discovered during development.

## 2025-03-04 - Screen Reader Friendly Main Header Navigation Controls
**Learning:** Icon-only interactive controls (such as sidebar toggle, notification bell, and user avatar button) in key persistent components like the global top-bar must be accompanied by explicit screen-reader accessible attributes (`aria-label`, `aria-haspopup`, and `aria-expanded`). Without these, users relying on assistive technology may navigate through critical global dashboard features without understanding what each button does or what overlay state is currently active.
**Action:** Always provide precise `aria-label`s on top bar controls, and dynamically manage `aria-expanded` and `aria-haspopup` attributes when rendering dropdown triggers to ensure full screen-reader transparency.
