# Bolt's Performance Journal ⚡

## 2025-03-05 - [React Render Loop Object Allocations]
**Learning:** Defining static mappings/dictionaries of complex React Node elements inside functional components causes React to instantiate all elements in the dictionary on every single render. This triggers excessive memory allocations, CPU cycles, and garbage collection overhead, particularly for frequently-rendered elements like sidebar icons.
**Action:** Extract all static mappings of React Elements out of the component function scope, or convert them to dynamic `switch/case` branches using helper functional components to ensure only the single desired element is instantiated on render. Wrap frequently rendered components in `React.memo` to eliminate redundant renders altogether.
