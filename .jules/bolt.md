# Bolt's Performance Journal

## 2025-02-13 - Eliminate Wasteful Context Subscriptions and Re-renders in Layout
**Learning:** Subscribing layout leaf nodes (like `MenuItem.tsx`) to global hooks like `useSession` causes unnecessary component re-renders whenever the global state changes, even if the node does not use the fetched data. Furthermore, frequently updated layout parent components can trigger massive cascading child re-renders. Wrapping leaf components in `React.memo` with named function syntax prevents SWC syntax compilation issues and ensures they only render when their actual props change.
**Action:** Always scan layout leaf components to eliminate unused hook subscriptions (especially NextAuth `useSession`), and memoize list elements using named-function `React.memo` syntax.
