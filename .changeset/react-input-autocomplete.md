---
'@ptrn/react': patch
---

`Input` and `InputField` accept every HTML autocomplete token in `autoComplete` (`name`, `email`, `tel`, `shipping postal-code` and so on), not only `off` and `on`, so a field that asks for the user's own details can name its purpose for autofill and assistive technology. The default is still `off`.
