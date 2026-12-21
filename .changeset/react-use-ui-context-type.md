---
'@ptrn/react': patch
---

`useUIContext` declares its return type, `UIContextProps`, so its published type no longer degrades to `any` in consumer projects.
