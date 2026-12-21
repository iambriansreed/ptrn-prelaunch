---
'@ptrn/web': patch
---

`ptrn-input-phone` and `ptrn-password` take an `autocomplete` attribute, so the browser and password managers can fill them in. This changes existing behavior: both used to force `autocomplete="off"`. `ptrn-input-phone` now defaults to `tel-national` (the number without the country code the country button holds) and `ptrn-password` to `current-password`; set `autocomplete="new-password"` on a sign-up or change-password form, or `off` to opt out.
