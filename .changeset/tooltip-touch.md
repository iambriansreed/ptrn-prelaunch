---
'@ptrn/react': patch
'@ptrn/web': patch
---

Tooltip: a tap no longer opens it. Touch browsers fire mouseover and focus for a tap but no mouseleave, so the tooltip of an icon-only button stuck on screen after a tap and moved with the page while it scrolled. Hover and keyboard focus show it as before.
