import { ComboBox } from './ComboBox';
import { presets } from './ComboBoxExample';
import { spec } from './spec';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { describeBehaviors } from '-/rtl/spec';
import { render, screen } from '-/rtl/util';

// One test per behavior in spec.ts. A behavior without a test fails, and so does a test the spec does not list.
describeBehaviors(spec, {
    renders: () => {
        render(<ComboBox {...presets[0].propState} />);

        expect(screen.getByText('whoop there it is')).toBeInTheDocument();
    },
    'axe-clean': async () => {
        for (const preset of presets) {
            await hasNoBasicA11yIssues(<ComboBox {...preset.propState} />)();
        }
    },
});

