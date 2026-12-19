import { useState } from 'react';
import { Textarea, TextareaProps } from '.';
import { Field } from '-/components/Field';
import { ComponentExample } from '-/utils/demo';

export const TextareaExample: ComponentExample<TextareaProps> = {
    defaultState: {
        'aria-label': 'Message',
    },
    render: ({ props, Component }) => <Component {...props} />,
    presets: [
        {
            label: 'Character count',
            propState: {
                'aria-label': 'Describe the issue',
                name: 'issue',
                maxLength: 500,
                showCharacterCount: true,
                value: 'The streetlight at the corner of 5th and Main has been out since Tuesday.',
            },
        },
    ],
    variants: {
        showCharacterCount: false,
    },
    containerStyle: {
        width: 320,
        padding: 0,
    },
};

export const Usage = () => {
    const [value, setValue] = useState<string | undefined>('');

    return (
        <div style={{ width: 320 }}>
            <Field controlId="example-textarea" helperText="Include as much detail as you can." label="Message">
                <Textarea id="example-textarea" name="example-name" onChange={setValue} value={value} />
            </Field>
        </div>
    );
};
