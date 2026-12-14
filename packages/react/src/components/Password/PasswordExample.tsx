import { useState } from 'react';
import { Password, PasswordProps } from '.';
import { Field } from '-/components/Field';
import { ComponentExample } from '-/utils/demo';

export const PasswordExample: ComponentExample<PasswordProps> = {
    defaultState: {
        'aria-label': 'Password',
    },
    containerStyle: { width: 320, padding: 0 },
};

export const Usage = () => {
    const [value, setValue] = useState<string | undefined>('');

    return (
        <div>
            <Field controlId="example-password" helperText="Use at least 12 characters." label="Password">
                <Password
                    aria-label="Password"
                    id="example-password"
                    name="password"
                    onChange={(next) => setValue(next)}
                    value={value}
                />
            </Field>
        </div>
    );
};
