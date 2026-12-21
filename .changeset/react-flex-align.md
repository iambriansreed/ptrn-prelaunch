---
'@ptrn/react': patch
---

`Flex` no longer defaults `align` to `flex-start`. Without `align`, `align-items` is left to CSS, so children stretch across the cross axis as they do in any flex container (a column's children fill its width). This changes existing behavior: pass `align="flex-start"` to keep each child at its own size.
