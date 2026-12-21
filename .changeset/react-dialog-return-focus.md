---
'@ptrn/react': patch
---

`Dialog` and `Modal` take a `returnFocus` prop: an element, or a function that returns one, to focus when the dialog closes instead of the element that opened it. Use it when the action in the dialog disables or removes its opener, where focus used to fall to the page. It also works with `disableFocusTrap`. When it gives nothing, focus returns to the opener as before.
