---
'@ptrn/styles': patch
---

Add `@ptrn/styles/fonts.latin.css`, a lighter alternative to `fonts.css`: Public Sans 400, 500, 600, 700 and 400 italic, Merriweather 400 and 700, and Roboto Mono 400 and 700, Latin subset only. A Vite build copies 18 font files for it instead of the 356 `fonts.css` brings. The README now says when to pick `fonts.css`, `fonts.latin.css` or `fonts.google.css`, and that each color family's base step is `-medium` (there is no bare `--theme-color-primary`).
