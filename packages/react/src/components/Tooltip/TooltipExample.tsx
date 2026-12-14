import { TooltipProps } from './Tooltip';
import { ComponentExample } from '-/utils/demo';

export const TooltipExample: ComponentExample<TooltipProps> = {
    defaultState: {
        children: (triggerProps) => <span {...triggerProps}>Hover me</span>,
    },
    presets: [
        {
            label: 'Long label tooltip',
            propState: {
                label: 'This is a longer tooltip label to demonstrate how the tooltip handles more content.',
                placement: 'top',
                children: (triggerProps) => <span {...triggerProps}>Long tooltip label</span>,
            },
        },
        {
            label: 'No label',
            propState: {
                label: '',
                placement: 'top',
                children: (triggerProps) => <span {...triggerProps}>No label</span>,
            },
        },
    ],
    render: ({ props, Component }) => {
        return <Component {...props}>{props.children || (() => <span>No hover</span>)}</Component>;
    },
};
