---
'@ptrn/react': minor
'@ptrn/mcp': patch
---

`UIProvider` now renders a `StylesProvider`, so wrapping the app in `UIProvider` loads the tokens, the themes and the base styles with no `<StylesProvider />` of its own. The new `styles` prop passes `StylesProvider`'s options (`styles={{ themes: ['forest'] }}`), or `styles={false}` turns it off for an app that loads the stylesheets itself. An app that still renders its own `StylesProvider` keeps working. The fonts are still one import in the app's entry (`@ptrn/styles/fonts.css`).
