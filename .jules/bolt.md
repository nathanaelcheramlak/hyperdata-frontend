# Bolt's Performance Journal

## 2026-07-21 - Unused useSession Subscriptions and SVG Recreation in Layout
**Learning:** Subscribing layout-level elements to heavy hooks like NextAuth's `useSession` causes unnecessary re-renders of static elements across the entire layout hierarchy. In addition, defining inline static SVGs inside components recreates them on every render cycle, leading to high garbage collection overhead and rendering lag.
**Action:** Always avoid subscribing static sidebar/layout components to global contexts when the data is unused. Extract static assets/SVGs outside of the render cycle by utilizing external mapping objects or pure functional icon-builders.
