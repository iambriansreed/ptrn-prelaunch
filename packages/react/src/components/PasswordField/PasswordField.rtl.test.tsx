import { PasswordField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => (
    <PasswordField label="Example field label" name="example-field-name" onChange={() => {}} value="" />
);

describe('PasswordField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    it('passes autoComplete to the input', () => {
        render(
            <PasswordField
                autoComplete="new-password"
                label="New password"
                name="password"
                onChange={() => {}}
                value=""
            />,
        );

        expect(screen.getByLabelText('New password')).toHaveAttribute('autocomplete', 'new-password');
    });
});
