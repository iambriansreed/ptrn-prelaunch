import { useState } from 'react';
import { ValidationChecklist, ValidationChecklistProps, validationChecklistId } from '.';
import { ComponentExample } from '-/utils/demo';

export const ValidationChecklistExample: ComponentExample<ValidationChecklistProps> = {
    containerStyle: { width: 320 },
    defaultState: {
        id: 'validation-checklist-demo',
        heading: 'Code requirements',
        value: 'Abc',
        requirements: [
            { label: 'Use at least one uppercase character', test: /[A-Z]/ },
            { label: 'Use at least one number', test: /\d/ },
            { label: 'Use at least 8 characters', test: /^.{8,}$/ },
        ],
    },
    disableProps: ['requirements'],
    render: ({ props, Component }) => <Component {...props} />,
    variants: false,
};

export const Usage = () => {
    const [value, setValue] = useState<string>('');

    return (
        <div style={{ width: 320 }}>
            <label htmlFor="example-code">Code</label>
            <input
                aria-describedby={validationChecklistId('example-code')}
                id="example-code"
                onChange={(event) => setValue(event.target.value)}
                value={value}
            />
            <ValidationChecklist
                heading="Code requirements"
                id="example-code"
                requirements={[
                    { label: 'Use at least one uppercase character', test: /[A-Z]/ },
                    { label: 'Use at least one number', test: /\d/ },
                    { label: 'Use at least 8 characters', test: (next) => next.length >= 8 },
                ]}
                value={value}
            />
        </div>
    );
};
