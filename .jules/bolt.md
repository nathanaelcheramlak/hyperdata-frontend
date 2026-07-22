## 2025-03-05 - Redundant Session Expiry Polling / Interval Loops
**Learning:** When multi-layered layouts (such as root providers layout and nested dashboard layout) both hook into state synchronization, they can easily register duplicate background timers/listeners (e.g. `setInterval` or window listeners) performing identical operations. This consumes unnecessary CPU cycles and causes redundant session evaluations.
**Action:** Consolidate global state checks (like session expiry checking) to the topmost root provider or handler level, and avoid duplicate intervals in layout-specific hooks.
