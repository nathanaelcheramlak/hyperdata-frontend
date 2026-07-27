# Bolt's Journal - Performance Optimizations

⚡ Bolt: A performance-obsessed agent.

## 2025-03-01 - React.memo on Icons Component
**Learning:** Pure representational components (like SVG Icon maps) rendering within active sidebars/menus re-render unnecessarily on parent component re-renders (e.g., pathname, state, toggling), even if their properties (iconName, active/strokeColor) don't change. Memoization with React.memo prevents recalculating SVG DOM templates and saves layout computation time.
**Action:** Use React.memo on core Icon components that are rendered frequently inside layout containers.
