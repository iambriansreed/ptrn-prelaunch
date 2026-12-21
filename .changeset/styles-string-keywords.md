---
'@ptrn/styles': patch
---

String tokens that are plain CSS keywords are no longer quoted, so they work in properties: `--theme-global-focus-style` is `solid` (was `"solid"`), and `--component-button-padding` and `--component-button-size` are `medium` (was `"medium"`), in every theme and in `tokens.js`. Any other string keeps its quotes.
