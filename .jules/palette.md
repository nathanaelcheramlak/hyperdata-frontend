# Palette's UX & Accessibility Journal

## 2025-02-18 - Improve Pagination Controls Accessibility
**Learning:** Icon-only navigation buttons (such as pagination chevron buttons) are completely non-descriptive to screen readers and assistive technologies if they lack an explicit `aria-label`. Standard visual-only cues like left/right chevrons must be paired with proper semantic text to satisfy key accessibility benchmarks (like WCAG 2.1).
**Action:** Always verify that custom or layout pagination wrapper components have descriptive `aria-label`s on any icon-only triggers.
