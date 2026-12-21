---
'@ptrn/react': patch
---

`InputPhone` and `Password` (and their `InputPhoneField` and `PasswordField` wrappers) take an `autoComplete` prop, so the browser and password managers can fill them in. This changes existing behavior: both used to force `autocomplete="off"`. `InputPhone` now defaults to `tel-national` (the number without the country code the country button holds) and `Password` to `current-password`; pass `autoComplete="new-password"` on a sign-up or change-password form, or `off` to opt out.
