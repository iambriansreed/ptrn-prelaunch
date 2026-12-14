import { Img } from './Img';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render } from '-/rtl/util';

const TestBed = () => <Img alt="Maya Patel" src="/avatar-01.png" />;

describe('Img (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getByAltText } = render(<TestBed />);

        expect(getByAltText('Maya Patel')).toBeInTheDocument();
    });
});
