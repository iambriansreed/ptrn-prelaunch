---
'@ptrn/react': patch
---

Select: the combobox is aria-invalid when `invalid` is set, so screen readers announce the error its aria-errormessage points to. The native select and the Web Component already did this.
