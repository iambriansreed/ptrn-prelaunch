import { ComboBoxProps } from '.';
    import { ComponentExample, Preset } from '-/utils/demo';
    
    export const presets: Preset<ComboBoxProps>[] = [];
    
    export const ComboBoxExample: ComponentExample<ComboBoxProps> = {
    
        defaultState: {},
        disableProps: [],
        presets,
        render: ({ props, Component }) => <Component {...props} />,
        sections: [],
        variants: {},
    };
    