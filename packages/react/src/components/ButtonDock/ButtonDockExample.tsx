import { ButtonDockProps } from '.';
import { ComponentExampleFn, Preset } from '-/utils/demo';

export const presets: Preset<ButtonDockProps>[] = [
    {
        label: 'One button',
        propState: {
            mode: 'inline',
            primaryButton: {
                children: 'Send',
                label: 'Send',
            },
            secondaryButton: undefined,
        },
    },
    {
        label: 'Two buttons',
        propState: {
            mode: 'inline',
            arrangement: 'fill',
            secondaryButton: {
                children: 'Cancel',
                label: 'Cancel',
            },
            primaryButton: {
                children: 'Send',
                label: 'Send',
            },
        },
    },
    {
        label: 'Two buttons spread',
        propState: {
            mode: 'inline',
            arrangement: 'spread',
            secondaryButton: {
                children: 'Cancel',
                label: 'Cancel',
            },
            primaryButton: {
                children: 'Send',
                label: 'Send',
            },
        },
    },
];

export const ButtonDockExample: ComponentExampleFn<ButtonDockProps> = ({ action }) => ({
    containerStyle: {
        height: '200px',
        width: '100%',
        padding: '0 0 16px 0',
        justifyContent: 'end',
        overflow: 'hidden',
    },
    defaultState: presets[1].propState,
    disableProps: [],
    presets,
    render: ({ props, Component }) => {
        const newProps = { ...props };
        if (newProps.primaryButton) {
            newProps.primaryButton = {
                ...newProps.primaryButton,
                onClick: () => action('Primary button clicked'),
            };
        }
        if (newProps.secondaryButton) {
            newProps.secondaryButton = {
                ...newProps.secondaryButton,
                onClick: () => action('Secondary button clicked'),
            };
        }
        return <Component {...newProps} />;
    },
    sections: [],
    variants: false,
});
