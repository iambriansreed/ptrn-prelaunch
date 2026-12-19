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
                label: 'Land size',
                description: 'Round to the nearest tenth of an acre.',
            },
        },
        {
            label: 'Mask: phone',
            propState: {
                value: '',
                type: 'text',
                mask: 'phone',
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
