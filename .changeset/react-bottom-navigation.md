---
'@ptrn/react': patch
'@ptrn/mcp': patch
---

BottomNavigation is Stable and released: the docs site lists it and the Model Context Protocol server offers it, with a behavior spec. In fixed mode, it now leaves a spacer as tall as the bar where it is placed, so the end of the page can scroll out from under it, and sets `scroll-padding-bottom` on the page, so a focused element scrolls into view above the bar instead of behind it. BottomNavigation renders nothing with fewer than two options, as its `options` prop already said; a fixed bar now stacks at `--z-index-navbar`, under menus, the scrim and dialogs, instead of above them; and from 640px the wider indicator follows the selected destination instead of the one the arrow keys are on. TabList, and so TabGroup, SegmentedControl and BottomNavigation, no longer points each tab's `aria-controls` at the tab list itself.
