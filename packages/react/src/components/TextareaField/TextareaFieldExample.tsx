import { TextareaFieldProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

const base = { label: 'Message', name: 'message', value: '' } satisfies Partial<TextareaFieldProps>;

/** What the field adds to Textarea: the helper text, the required mark and the error. */
export const presets: Preset<TextareaFieldProps>[] = [
    { label: 'Helper text', propState: { ...base, helperText: 'Include as much detail as you can.' } },
    { label: 'Required', propState: { ...base, helperText: 'Include as much detail as you can.', required: true } },
    { label: 'Error', propState: { ...base, errorMessage: 'Enter a message.' } },
];

export const TextareaFieldExample: ComponentExample<TextareaFieldProps> = {
    containerStyle: { width: 320, padding: 0 },
    defaultState: { ...base, helperText: 'Include as much detail as you can.' },
    presets,
};
