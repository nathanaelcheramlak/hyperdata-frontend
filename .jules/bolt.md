# BOLT'S JOURNAL - CRITICAL LEARNINGS ONLY

This file tracks performance learnings and optimization decisions.

Format:
## YYYY-MM-DD - [Title]
**Learning:** [Insight]
**Action:** [How to apply next time]

## 2025-03-05 - [React.memo Optimization in Next.js Sidebar Navigation]
**Learning:** In a highly interactive Next.js application where layout elements (like the sidebar) frequently slide or toggle state, leaf components such as `MenuItem` and `UserProfile` will trigger full re-render passes. Wrapping these layout leaf components in `React.memo` effectively cuts out redundant rendering cycles because their individual prop references remain shallowly equal on state toggles. Adding `displayName` to the memoized components is critical to ensure proper component recognition in React DevTools.
**Action:** Use `React.memo` proactively for lightweight repeating or static layout components inside highly interactive/frequently toggling containers. Always attach `displayName` for easier profiling/debugging.
