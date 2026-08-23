## 2025-05-22 - Intl.DateTimeFormat Caching for High-Frequency Rendering

**Learning:** `toLocaleDateString`, `toLocaleString`, and direct `new Intl.DateTimeFormat(...)` invocations incur heavy locale and option parsing overhead when formatting dates repeatedly across large lists/tables. Caching `Intl.DateTimeFormat` instances in a module-level `Map` speeds up formatting by ~17x to 28x (~94-96% execution time reduction). When caching `Intl.DateTimeFormat`, pass `undefined` (not string `'default'`) for default system locale to avoid runtime `RangeError`.

**Action:** Always wrap date formatting utilities with a Map-based `Intl.DateTimeFormat` cache and ensure `undefined` is used when no explicit locale parameter is passed.
