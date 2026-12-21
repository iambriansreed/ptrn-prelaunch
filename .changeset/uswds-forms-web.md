---
'@ptrn/web': minor
---

Form controls closer to USWDS, matching `@ptrn/react`:

- `ptrn-combo-box` (new): the USWDS combo box, with `<option>` children as in the select it enhances.
- `ptrn-search` gains the USWDS submit button (`submit-label`, `hide-submit-button`) and a search landmark; the button and Enter fire `ptrn-submit` and submit the form around it.
- `ptrn-select` takes `native` to render a real `<select>`.
- `ptrn-input` takes `mask` (`phone`, `ssn`, `zip`, `alphanumeric`, `card`, or a template such as `99/99`); `ptrn-input-phone` masks through the same helpers.
