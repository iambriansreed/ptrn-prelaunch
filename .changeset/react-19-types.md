---
'@ptrn/react': patch
---

Type-check against `@types/react` 19 as well as 18: callback refs no longer return a value, `Checkbox` passes `useRef` its initial value, and the `ElementProps` types import `JSX` from React instead of the global namespace.
