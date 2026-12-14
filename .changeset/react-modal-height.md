---
'@ptrn/react': patch
---

Modal: the modal now grows and shrinks with its content, up to the space on screen, and scrolls inside beyond that, whenever the content changes. It used to set its height in script when it opened and again only when the window resized, so content that changed afterwards, such as results replacing a loading placeholder, was cut off at the old height.
