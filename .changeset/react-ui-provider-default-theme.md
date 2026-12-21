---
'@ptrn/react': patch
---

`UIProvider` takes a `defaultTheme` prop, the theme to start on (for example one the app saved from an earlier visit). It is set as `data-uswds-theme` from the first render, and `setTheme` changes it after.
