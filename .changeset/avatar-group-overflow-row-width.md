---
'@ptrn/react': patch
'@ptrn/web': patch
---

Menus opened with a click no longer show a grey row nobody hovered: the active item in AvatarGroup's "+N" menu and in MenuButton is filled only when it has keyboard focus or the pointer is on it. Combo box options still fill as the arrow keys move through them. The rows in AvatarGroup's "+N" menu also fill the menu again, where 16px of padding on its right had left them short of the edge.
