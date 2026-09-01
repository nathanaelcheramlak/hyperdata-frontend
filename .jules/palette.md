# Palette Journal - UX & Accessibility Learnings

## 2025-05-18 - Pagination Button Accessibility Attributes
**Learning:** Custom pagination controls using generic `Button` triggers lack screen reader context if icon-only chevrons lack `aria-label`s and numbered page triggers lack `aria-current="page"`.
**Action:** When designing pagination components, always apply explicit `aria-label="Previous page"` / `aria-label="Next page"` to icon-only navigation controls, and set `aria-label="Page X"` and `aria-current={isCurrent ? "page" : undefined}` on page number buttons.
