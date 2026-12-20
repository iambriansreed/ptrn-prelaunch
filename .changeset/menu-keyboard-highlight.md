---
'@ptrn/react': patch
'@ptrn/web': patch
---

The focused item in MenuButton, MenuLanguage and AvatarGroup's "+N" menu is filled again whenever the keyboard opened the menu or moved through it, in every browser. It no longer depends on `:focus-visible`, which browsers set differently when script moves focus. A menu opened with a click still shows no fill until the arrow keys are used. The Web Component AvatarGroup's "+N" menu now fills a row on hover and keyboard focus, as React's does.
