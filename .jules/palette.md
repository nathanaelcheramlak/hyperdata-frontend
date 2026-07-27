# Palette's Journal - Critical UX/Accessibility Learnings

## 2025-03-05 - Improving TopBar Keyboard & Screen Reader Accessibility
**Learning:** Icon-only interactive elements (like custom dropdown trigger buttons, notification bell buttons, and mobile menu toggles) are common in web interfaces but present critical accessibility hurdles. Without descriptive `aria-label` or state indicators (`aria-expanded`, `aria-haspopup`), screen readers cannot announce the purpose or state of these interactive controls. Additionally, adding visual cues like tooltip attributes or consistent keyboard indicators ensures a smooth, robust user experience.
**Action:** Always verify icon-only buttons have descriptive `aria-label` attributes and correct state indicators. Run automatic accessibility linters or test manually with tab order checking to prevent accessibility drift.
