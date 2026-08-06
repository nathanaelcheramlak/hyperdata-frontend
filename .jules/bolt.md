## 2025-03-01 - Switch over Dictionary in Render Loops
**Learning:** Initializing large dictionary maps (like `iconMap` mapping names to heavy SVG elements) inside a React render loop instantiates and re-creates every element in the dictionary on every render, even though only one element is returned. This causes significant garbage collection overhead and memory churn.
**Action:** Use a `switch` statement or declare static element arrays/maps outside the render loop to prevent re-creation of unused elements.

## 2025-03-01 - Avoid useSession in Child Components of Sidebar
**Learning:** Subscribing to heavy global contexts like `useSession` in frequently rendered child components (such as sidebar menu items) triggers unnecessary subscriptions and re-renders when the parent already holds or can pass the state down, or when the data is entirely unused.
**Action:** Keep component hierarchies lean and lift state/subscriptions to the parent layout level where possible.
