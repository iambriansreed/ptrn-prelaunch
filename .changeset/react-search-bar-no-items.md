---
'@ptrn/react': patch
---

`SearchBar` without `items` is a plain search field: it no longer opens a "No results found" list for every query. This changes existing behavior. With `items`, including an empty array, a query that matches nothing still shows "No results found".
