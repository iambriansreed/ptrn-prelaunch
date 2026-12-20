import { InputFieldProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

const base = { autoComplete: 'email', label: 'Email', name: 'email', value: '' } satisfies Partial<InputFieldProps>;

/** What the field adds to Input: the helper text, the required mark and the error. */
export const presets: Preset<InputFieldProps>[] = [
    { label: 'Helper text', propState: { ...base, helperText: 'We send the receipt to this address.' } },
    { label: 'Required', propState: { ...base, helperText: 'We send the receipt to this address.', required: true } },
    { label: 'Error', propState: { ...base, errorMessage: 'Enter an email address, like name@example.com.' } },
];

export const InputFieldExample: ComponentExample<InputFieldProps> = {
    containerStyle: { width: 320, padding: 0 },
    defaultState: { ...base, helperText: 'We send the receipt to this address.' },
    presets,
};
