---
'@ptrn/react': patch
'@ptrn/mcp': patch
---

Flag and Img are Stable and released: the docs site lists them and the Model Context Protocol server offers them, each with a behavior spec. A Flag is now named by its country in English (`us` is "United States", `_European_Union` is "European Union") instead of its code, which screen readers spelled out letter by letter; pass `aria-label` to name it in another language, or `aria-hidden` when the country is written beside it. Img now never grows wider than its container and keeps its proportions as it shrinks, so a page with a large image still reflows on a narrow screen.
