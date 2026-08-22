## 2025-02-18 - Pagination ARIA and Semantic Navigation
**Learning:** Pagination controls across the app lacked `<nav aria-label="Pagination">` wrappers, explicit `aria-label` descriptors on icon-only navigation buttons and page-size select inputs, and `aria-current="page"` on active page buttons.
**Action:** Always wrap pagination components in `<nav aria-label="...">`, ensure icon-only previous/next triggers have explicit `aria-label` descriptions, mark page numbers with `aria-label` and `aria-current`, and mark ellipsis spacers as `aria-hidden="true"`.
