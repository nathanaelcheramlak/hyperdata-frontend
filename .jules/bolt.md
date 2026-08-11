# Bolt's Performance Journal

This journal documents critical performance-related learnings.

## 2025-02-14 - Prevent global session hook dependency in sidebar items
**Learning:** Subscribing individual frequently rendered sidebar menu elements to a heavy global context hook like `useSession` when that data is unused induces wasteful re-renders. Additionally, extracting static objects or memoizing elements helps reduce garbage collection overhead and re-renders.
**Action:** Remove `useSession` from individual list item components (`MenuItem`) and leverage parent state or memoization.
