---
'@ptrn/react': patch
---

`ListItem` takes a `truncate` prop (default `true`); `false` lets the label wrap onto more lines instead of cutting it short with a tooltip. `CheckboxOption` and `RadioOption` pass `false`, so checkbox and radio labels, including those in `CheckboxGroup` and `RadioGroup`, wrap as USWDS labels do. This changes existing behavior for those options; menus and `Select` keep truncating.
