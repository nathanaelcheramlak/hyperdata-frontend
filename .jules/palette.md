# Palette's Journal - CRITICAL LEARNINGS ONLY

This journal is for critical UX/accessibility learnings discovered while improving the 'hyperdata-frontend' application.

## 2025-03-01 - Accessible Screen Reader Titles for Radix Dialogs
**Learning:** Radix UI DialogContent component strictly requires a DialogTitle component to satisfy screen reader accessibility (aria-labelledby). Using empty `<DialogTitle></DialogTitle>` suppresses development console warnings but results in a blank, non-descriptive announcement for assistive technology users. Using the screen-reader-only Tailwind class `sr-only` coupled with a descriptive fallback title (e.g., `<DialogTitle className="sr-only">Dialog Content</DialogTitle>`) resolves this critical accessibility gap completely without affecting visual layout or spacing.
**Action:** Always provide a default screen-reader-only description within fallback `<DialogTitle>` components to guarantee proper screen reader accessibility.
