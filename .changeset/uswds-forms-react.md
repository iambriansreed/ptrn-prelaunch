---
'@ptrn/react': minor
---

Form controls closer to USWDS:

- `ComboBox` (new, Dev): a select you can type into, after the USWDS combo box. Typing narrows the options (those that start with the text, then those that contain it), a toggle button opens the full list, "Clear the select contents" empties it, the result count is announced, and leaving the field puts back the chosen label. It holds one option or nothing and submits its value under `name`.
- `Search` replaces `SearchBar` (renamed to the USWDS name; nothing was published under the old one). It is now a search landmark with a submit button joined to the field: "Search" at medium and large, the icon at small, `submitLabel` to change it, `hideSubmitButton` to leave it out. `onSubmit` makes it its own form. `items` still filters live results. `SearchBarProps` and `SearchBarOption` are now `SearchProps` and `SearchOption`.
- `Select` takes `native` to render a real `<select>`, as USWDS does. The custom list stays the default.
- `Form` (new, Utility): the layout of USWDS `usa-form`, a 320px column (480px with `large`), even spacing, an optional `legend` and `requiredNote`.
- `InputMask` (new, Utility) and `Input`'s `mask` prop: the USWDS input mask, with `phone`, `ssn`, `zip`, `alphanumeric` and `card` presets or a template of your own. The field writes the literals, ignores keys the mask does not take and shows the unfilled template as underscores. `InputPhone` now masks its number through the same code.
