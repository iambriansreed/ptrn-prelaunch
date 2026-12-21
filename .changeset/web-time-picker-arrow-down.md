---
'@ptrn/web': patch
---

On an empty `ptrn-time-picker`, ArrowDown starts a segment at its last value (12, 59, PM), as `@ptrn/react`'s TimePicker does. It started at the first value, the same as ArrowUp.
