## 2025-05-22 - Date Formatting Intl Instance Caching
**Learning:** Date formatting utilities in `src/app/types/dateUtils.ts` previously instantiated new `Intl.DateTimeFormat` configurations or called `toLocaleDateString` on every date formatting call, causing severe CPU overhead during list/table renders (~100µs per call).
**Action:** Always cache `Intl.DateTimeFormat` instances in a Map keyed by locale and options string when creating date formatting helper functions.
