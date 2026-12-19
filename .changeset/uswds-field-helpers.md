---
'@ptrn/react': minor
'@ptrn/web': minor
---

Field helpers from USWDS:

- Input and Textarea take `showCharacterCount` with `maxLength` (`show-character-count` and `maxlength` on `ptrn-input` and `ptrn-textarea`) to show "12 characters left" under the field. The limit becomes soft, as in USWDS: text past it is kept and marks the field invalid, so a paste is never cut off silently.
- Input and Password take `requirements` (`.requirements` on `ptrn-input` and `ptrn-password`) to show a checklist that ticks off each rule as the value meets it.
- New utilities CharacterCount and ValidationChecklist, for a custom control.
- New DateMemorable and DateMemorableField (`ptrn-date-memorable`): a month select with day and year fields, for dates the user already knows. In development.
- New DatePickerRange (`ptrn-date-picker-range`): two linked date pickers where each limits the other. In development.
- Calendar and DatePicker take `minDate`, `maxDate` and `range` (`min`, `max`, `range-start`, `range-end` on `ptrn-calendar`; `min-date`, `max-date`, `range-start`, `range-end` on `ptrn-date-picker`).
- `ptrn-input` takes `inputmode`.
