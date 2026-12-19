import { FormProps } from '.';
    import { ComponentExample, Preset } from '-/utils/demo';
    
    export const presets: Preset<FormProps>[] = [];
    
    export const FormExample: ComponentExample<FormProps> = {
    
        defaultState: {},
        disableProps: [],
        presets,
        render: ({ props, Component }) => <Component {...props} />,
        sections: [],
        variants: {},
    };
    