---
'@ptrn/web': patch
---

`ptrn-search-bar` shows and announces "No results found" only when it has `ptrn-search-bar-item` children and none matches the query. This changes existing behavior: without items it used to show "No results found" for every query; it now shows no list and works as a plain search field.
