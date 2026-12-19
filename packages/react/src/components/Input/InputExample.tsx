import { useState } from 'react';
import { Input, InputProps } from '.';
import { Field } from '-/components/Field';
import { INPUT_MASKS } from '-/components/InputMask';
import { ComponentExample } from '-/utils/demo';

export type InputExampleProps = InputProps & { label: string; description?: string };

export const InputExample: ComponentExample<InputExampleProps> = {
    containerStyle: { width: 320, padding: 0 },
    defaultState: {
        label: 'Project name',
        'aria-label': 'Project name',
        description: 'Use a short name your team will recognize.',
        placeholder: 'Website redesign',
    },
    render: ({ props, Component }) => <Component {...props} />,
    presets: [
        {
            label: 'Currency',
            propState: {
                value: '',
                type: 'number',
                mask: undefined,
                leading: '$',
                trailing: undefined,
                placeholder: '0.00',
                name: 'currency',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                label: 'Balance',
                description: 'Use the balance from your latest statement.',
            },
        },
        {
            label: 'Percent',
            propState: {
                value: '',
                type: 'number',
                mask: undefined,
                leading: undefined,
                trailing: '%',
                placeholder: '0',
                name: 'percent',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                label: 'Growth rate',
                description: 'The expected change over one year.',
            },
        },
        {
            label: 'Dimension',
            propState: {
                value: '',
                type: 'number',
                mask: undefined,
                leading: undefined,
                placeholder: '0',
                trailing: 'Acre(s)',
                name: 'dimension',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                label: 'Land size',
                description: 'Round to the nearest tenth of an acre.',
            },
        },
        {
            label: 'Character count',
            propState: {
                value: '',
                type: 'text',
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'event-name',
                label: 'Event name',
                description: 'Shown on the public calendar.',
                maxLength: 25,
                showCharacterCount: true,
                requirements: undefined,
                mask: undefined,
            },
        },
        {
            label: 'Validation checklist',
            propState: {
                value: '',
                type: 'text',
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'code',
                label: 'Code',
                description: 'You received this code in your confirmation email.',
                maxLength: undefined,
                showCharacterCount: false,
                requirementsHeading: 'Code requirements',
                requirements: [
                    { label: 'Use at least one uppercase character', test: '[A-Z]' },
                    { label: 'Use at least one number', test: '\\d' },
                    { label: 'Use at least 8 characters', test: '^.{8,}$' },
                ],
                mask: undefined,
            },
        },
        {
            label: 'Mask: phone',
            propState: {
                value: '',
                type: 'text',
                mask: 'phone',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'tel',
                label: 'US telephone number',
                description: INPUT_MASKS.phone.example,
            },
        },
        {
            label: 'Mask: SSN',
            propState: {
                value: '',
                type: 'text',
                mask: 'ssn',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'ssn',
                label: 'Social Security number',
                description: INPUT_MASKS.ssn.example,
            },
        },
        {
            label: 'Mask: ZIP code',
            propState: {
                value: '',
                type: 'text',
                mask: 'zip',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'zip',
                label: 'ZIP code',
                description: INPUT_MASKS.zip.example,
            },
        },
        {
            label: 'Mask: alphanumeric',
            propState: {
                value: '',
                type: 'text',
                mask: 'alphanumeric',
                maxLength: undefined,
                showCharacterCount: false,
                requirements: undefined,
                leading: undefined,
                trailing: undefined,
                placeholder: undefined,
                name: 'postal-code',
                label: 'Alphanumeric',
                description: INPUT_MASKS.alphanumeric.example,
            },
        },
    ],
    variants: {
        type: false,
        showCharacterCount: false,
    },
    sections: [],
};

export const Usage = () => {
    const [value, setValue] = useState<string>();

    return (
        <div style={{ width: 320 }}>
            <Field controlId="example-control-id" helperText="We send the receipt to this address." label="Email">
                <Input autoComplete="email" id="example-control-id" name="email" onChange={setValue} value={value} />
            </Field>
        </div>
    );
};
