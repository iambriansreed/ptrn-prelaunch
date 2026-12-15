---
'@ptrn/web': patch
---

`ptrn-snackbar` no longer moves focus by default: its text is announced through the alert role while focus stays where it was, as a status message should. The `disable-focus-trap` attribute is replaced by `focus-trap`, which opts in to moving focus into the snackbar and keeping Tab inside, for a message that needs a decision; `sendSnackbar()` takes `focusTrap` in place of `disableFocusTrap`. Closing returns focus to where it was before only when focus was inside the snackbar, so a timeout no longer pulls focus back after the user has moved on.
