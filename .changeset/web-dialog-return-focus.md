---
'@ptrn/web': patch
---

`ptrn-dialog` and `ptrn-modal` take a `returnFocus` property (an element) or a `return-focus` attribute (a CSS selector looked up in the document as they close). When it names something that can take focus, closing moves focus there instead of back to the opener, for an opener that the action taken in the dialog disabled or removed. Without it, focus still returns to the opener.
