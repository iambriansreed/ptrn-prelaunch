import { SvgAdd } from '@ptrn/icons/Add';
import { Fab, FabProps } from './Fab';
import { ButtonExample } from '-/components/Button/ButtonExample';
import { ComponentExample } from '-/utils/demo';

export const presets = ButtonExample.presets || [];

export const FabExample: ComponentExample<FabProps> = {
    containerStyle: { display: 'block', height: '152px', width: '100%' },
    presets: ButtonExample.presets?.map((preset) => ({
        ...preset,
        propState: {
            ...preset.propState,
            size: undefined,
            variant: undefined,
        },
    })),
    defaultState: {
        container: 'local',
        placement: 'bottom-right',
    },
    variants: {
        container: false,
        placement: false,
        iconOnly: {
            icon: 'LocalLibrary',
            label: 'Library',
        },
    },
};

export const Usage = () => {
    return (
        <div style={{ width: '100%', height: 100 }}>
            <Fab icon={<SvgAdd />} label="Quick action" placement="bottom-right" variant="neutral" />
        </div>
    );
};
