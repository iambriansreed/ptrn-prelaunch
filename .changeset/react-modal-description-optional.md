---
'@ptrn/react': patch
---

`Modal`'s `description` is optional. It only sets the dialog's `aria-description` and is never shown on screen, so put the text people should read in the children. Without it (or with an empty string) the dialog has no `aria-description`. Existing callers keep working.
