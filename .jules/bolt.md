## 2025-02-14 - Redundant Context Subscription and Heavy SVG Object Garbage Collection
**Learning:** In Sidebar/layout components, subscribing frequently rendered child nodes to heavy global context hooks like `useSession` when the data is unused causes unexpected re-renders. Furthermore, constructing heavy JSX objects (such as SVG icon lists) inside the render lifecycle causes recurring garbage collection overhead.
**Action:** Remove unused context hook subscriptions and refactor SVG object mappings into conditional switch-case paths to bypass unnecessary object allocations.
