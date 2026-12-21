---
'@ptrn/web': patch
---

`ptrn-input` documents and types `autocomplete` as any HTML autocomplete token (`name`, `email`, `tel`, `shipping postal-code` and so on), not only `off` and `on`, so a field that asks for the user's own details can name its purpose for autofill and assistive technology. The default is still `off`.
