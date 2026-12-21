---
'@ptrn/react': patch
'@ptrn/mcp': patch
---

Flag is Stable and released: the docs site lists it and the Model Context Protocol server offers it, with a behavior spec. A Flag is now named by its country in English (`us` is "United States", `_European_Union` is "European Union") instead of its code, which screen readers spelled out letter by letter; pass `aria-label` to name it in another language, or `aria-hidden` when the country is written beside it.
