## 2025-05-22 - Cache Intl.DateTimeFormat for Date Utilities
**Learning:** Calling `date.toLocaleDateString()` or instantiating `new Intl.DateTimeFormat()` repeatedly when rendering lists or tables creates a new C++ Intl formatter object on every call in V8, causing noticeable CPU and GC overhead (~2.6s for 10k dates vs ~78ms with caching).
**Action:** Always cache `Intl.DateTimeFormat` instances using a Map keyed by locale and options when formatting dates in loops or table column definitions.
