# Bolt's Performance Journal

This journal documents critical, codebase-specific performance findings and learnings.

## 2025-02-14 - Redundant Context Subscriptions in Navigation Elements
**Learning:** Subscribing to global context hooks like `useSession` inside frequently rendered, static, or list-based layout child components (such as sidebar menu items) when the context data is unused triggers wasted layout re-renders whenever the context state updates. This creates unnecessary memory pressure and triggers garbage collection.
**Action:** Always check if a component is actively using values returned by a context hook. If not, remove the hook call. Combine this with `React.memo` using SWC-safe named function structures to ensure the component only re-renders when relevant props change.
