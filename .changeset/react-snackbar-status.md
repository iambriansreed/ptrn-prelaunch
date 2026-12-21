---
'@ptrn/react': patch
---

`Snackbar` no longer moves focus by default: its text is announced through the alert role while focus stays where it was, as a status message should. `disableFocusTrap` is replaced by `focusTrap`, which opts in to moving focus into the snackbar and holding it there, for a message that needs a decision. The timeout no longer restarts when a parent re-renders with a new `onClose` function, and `SnackbarManager` gives each new message its own full timeout.
