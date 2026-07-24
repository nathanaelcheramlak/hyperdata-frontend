# Palette Persona Journal - UX & Accessibility

This journal tracks critical UX and accessibility learnings while assisting with hyperdata-frontend.

## 2025-03-05 - Accessible Dialog/Modal Title Patterns in Radix UI / Shadcn
**Learning:** In Next.js/React applications using Radix UI/Shadcn dialogs, DialogContent elements require a nested DialogTitle component to satisfy screen reader context and ARIA specification requirements. If a design hides the title visually, it should still be present with screen-reader-only utility classes (e.g. `sr-only`) or inside a semantic header, rather than completely omitted or rendered as an empty placeholder.
**Action:** When working with `<Dialog>` and `<DialogContent>`, always ensure a valid `<DialogTitle>` is rendered. If it should not be visible to sighted users, use class `sr-only` to keep it accessible to assistive technologies.
