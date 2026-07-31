# Bolt's Performance Journal

## 2025-03-01 - Redundant Context Subscriptions and Re-rendering in Layout Components
**Learning:** Calling `useSession()` from next-auth/react in multiple small, highly repeated layout components (such as `MenuItem` in a navigation sidebar) subscribes all of them to the global session context. Whenever the session state is initialized or refreshed, all registered components are forced to re-render, even if they never use the session data. Removing unused hook calls prevents this cascade of redundant re-renders.
**Action:** Before utilizing a context hook like `useSession` or store selectors, always verify if the data is actually used. If not, prune the subscription immediately to isolate the component from state updates.

## 2025-03-01 - Heavy JSX/Object Instantiation in Render Loops
**Learning:** Defining large mapping objects of JSX/React elements (like a map of complex SVGs in an `Icons` component) inside the component's render loop causes expensive object and element allocations on every single render.
**Action:** Move static mapping objects or creator functions outside of the rendering scope, and wrap lightweight visual presentation components in `React.memo` using safe named functions to prevent SWC compilation errors.
