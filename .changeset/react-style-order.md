---
'@ptrn/react': patch
---

ptrn's injected stylesheets go before the app's own in `<head>` instead of after them, so an app rule now wins over a ptrn rule of the same specificity, in development and in a production build alike. Before, a production build's stylesheet link came first and ptrn won every tie.
