---
'@ptrn/react': patch
---

`Table` keeps its paging controls in view on a phone: only the table scrolls sideways, and the footer sits under it at the width of the table's box, wrapping onto a second line when it does not fit. Props other than the table's own now land on the root element only; they were also spread onto the `<table>`.
