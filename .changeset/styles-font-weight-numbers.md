---
'@ptrn/styles': patch
---

The `--theme-font-weight-*` tokens are now numbers instead of quoted Figma style names, so `font-weight: var(--theme-font-weight-bold)` works. Values change: in `default`, the color themes and their dark versions, `thin` and `light` are `300` (was `"light"`), `normal` is `400` (was `"regular"`), and `semibold`, `bold` and `heavy` are `700` (was `"bold"`); in `project-theme` and `project-theme-dark`, `thin`, `light` and `normal` are `400` (was `"regular"`) and `semibold`, `bold` and `heavy` are `800` (was `"extra bold"`). The token files keep the Figma names; `tokens.js` reports the new CSS values, and the build stops on a weight name it does not know.
