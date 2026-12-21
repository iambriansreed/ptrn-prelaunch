---
'@ptrn/react': patch
'@ptrn/web': patch
---

Dialog and Modal: when the dialog opens, focus passes over a close button marked `data-dialog-close` to the next control, or goes to the dialog itself when the close button is the only one. Modal marks its own close button, so it no longer takes focus on open, where screen readers read it out before anything the dialog says and its tooltip showed without anyone asking. It stays one Tab away. Mark the close button in your own Dialog content the same way. In `@ptrn/react` the dialog box also draws no focus ring when it takes focus itself, as in `@ptrn/web`.
