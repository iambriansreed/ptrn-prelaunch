import { ComponentExample, createUid } from '-/utils/demo';

export const RadioExample: ComponentExample = {
    defaultState: {
        'aria-label': 'Option 1',
    },
    render: ({ props, Component }) => <Component {...props} name={createUid('radio')} />,
};
