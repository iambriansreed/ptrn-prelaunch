import { Img } from './Img';
import { spec } from './spec';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { describeBehaviors } from '-/rtl/spec';
import { render } from '-/rtl/util';

describeBehaviors(spec, {
    informative: () => {
        const { getByRole } = render(<Img alt="Maya Patel" src="/avatar-01.png" />);

        expect(getByRole('img', { name: 'Maya Patel' })).toHaveAttribute('src', '/avatar-01.png');
    },
    decorative: () => {
        const { container, queryByRole } = render(<Img alt="" src="/avatar-01.png" />);

        expect(queryByRole('img')).not.toBeInTheDocument();
        expect(container.querySelector('img')).toHaveAttribute('alt', '');
    },
    'native-attributes': () => {
        const { getByRole } = render(
            <Img alt="Maya Patel" height={96} loading="lazy" src="/avatar-01.png" width={96} />,
        );
        const img = getByRole('img');

        expect(img).toHaveAttribute('width', '96');
        expect(img).toHaveAttribute('height', '96');
        expect(img).toHaveAttribute('loading', 'lazy');
        expect(img).toHaveAttribute('data-ptrn', 'img');
    },
    'axe-clean': async () => {
        await hasNoBasicA11yIssues(<Img alt="Maya Patel" src="/avatar-01.png" />)();
        await hasNoBasicA11yIssues(<Img alt="" src="/avatar-01.png" />)();
    },
});
