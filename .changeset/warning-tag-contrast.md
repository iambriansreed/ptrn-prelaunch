---
'@ptrn/styles': patch
'@ptrn/react': patch
---

Warning Tag and Avatar text meets 4.5:1: `--theme-color-warning-darker` is gold-60v in every light theme (5.7:1 on yellow-5, up from 4.1:1 with the kit's gold-50v), and the dark themes mirror it to their warning lighter. ProgressCircle's spec now says the ring stands still under prefers-reduced-motion, which the shared reset already does.
