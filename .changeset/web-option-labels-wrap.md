---
'@ptrn/web': patch
---

The labels of `ptrn-checkbox-option`, `ptrn-checkbox-group` and `ptrn-radio-group` options wrap onto more lines when they do not fit, and the row grows to hold them. This changes existing behavior: they used to be cut to one line with an ellipsis. Menu, select and switch option labels still stay on one line.
