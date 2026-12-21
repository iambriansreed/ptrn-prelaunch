---
'@ptrn/react': patch
---

Form controls inside a `Field` are named by its visible label. `Select`, `DatePicker`, `TimePicker`, `InputNumber`, `InputPhone` and `OTPInput` defaulted an `aria-label` ("Select one", "Enter or choose date", "Time picker" and so on) that won over the label, so two selects on one form were both announced as "Select one". A control whose id is the Field's `controlId` now drops that default: `Select` is named by the label and then its current option ("Country Canada"), and the `TimePicker` and `OTPInput` groups take the label through `aria-labelledby`. An `aria-label` passed to the control still wins, as it does on a native input.
