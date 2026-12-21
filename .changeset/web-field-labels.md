---
'@ptrn/web': patch
---

Form controls are named by their visible label, as in `@ptrn/react`. `ptrn-select` with a `label` is named through `aria-labelledby` by the label and then its current option ("Country Canada"), and `ptrn-otp-input` names its group and each cell from the label the same way, so the label's " (Required)" is read too. `ptrn-time-picker` drops its "Time picker" default when a `<label>` points at it or wraps it, so the label names the group. An `aria-label` on the element still wins. `ptrn-date-picker`, `ptrn-input-number` and `ptrn-input-phone` already left their default out when given a `label`.
