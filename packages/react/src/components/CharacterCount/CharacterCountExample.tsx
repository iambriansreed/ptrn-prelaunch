import { useState } from 'react';
import { CharacterCount, CharacterCountProps, characterCountHintId } from '.';
import { ComponentExample } from '-/utils/demo';

export const CharacterCountExample: ComponentExample<CharacterCountProps> = {
    containerStyle: { width: 320 },
    defaultState: { id: 'character-count-demo', maxLength: 50, value: 'Community garden cleanup' },
    render: ({ props, Component }) => <Component {...props} />,
    variants: false,
};

export const Usage = () => {
    const [value, setValue] = useState<string>('');

    return (
        <div style={{ width: 320 }}>
            <label htmlFor="example-count">Event name</label>
            <input
                aria-describedby={characterCountHintId('example-count')}
                id="example-count"
                onChange={(event) => setValue(event.target.value)}
                value={value}
            />
            <CharacterCount id="example-count" maxLength={25} value={value} />
        </div>
    );
};
