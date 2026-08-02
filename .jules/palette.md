## 2025-03-05 - Missing Focus Styles on Custom Dialog Close Buttons
**Learning:** In responsive layouts, developers sometimes duplicate custom Dialog UI modules (like `dialogBig.tsx` and `dialogLeft.tsx`) from a base template but fail to copy standard accessibility properties, such as focus outline rings for keyboard accessibility.
**Action:** When creating or modifying variant UI components, ensure that custom dialog close buttons retain proper focus and hover visibility attributes (`focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2`) rather than just visual styles.
