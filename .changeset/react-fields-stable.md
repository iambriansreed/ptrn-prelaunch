---
'@ptrn/react': patch
'@ptrn/mcp': patch
---

MenuButton and the field wrappers (DatePickerField, InputField, InputNumberField, InputPhoneField, OTPInputField, PasswordField, SelectField, TextareaField and TimePickerField) are Stable, so nothing is in preview. Each field has a behavior spec, example presets and a usage example, which the Model Context Protocol server serves. With an `errorMessage`, a field now marks its control invalid, as RadioGroupField and CheckboxGroupField already did: `aria-invalid` on the element the label names, and the error border. Before, the error reached assistive technology only through the alert, and InputNumberField announced `aria-invalid="false"`. `propsWithAria` no longer points `aria-describedby` at the helper text while an error replaces it.
