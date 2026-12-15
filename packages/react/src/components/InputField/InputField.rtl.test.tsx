import { InputField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => <InputField label="Example field label" name="example-field-name" onChange={() => {}} value="" />;

describe('InputField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    it('passes autocomplete tokens to the input, so a field can name its purpose', () => {
        render(
            <form>
                <InputField autoComplete="name" label="Full name" name="name" onChange={() => {}} value="" />
                <InputField autoComplete="email" label="Email" name="email" onChange={() => {}} value="" />
            </form>,
        );

        expect(screen.getByRole('textbox', { name: 'Full name' })).toHaveAttribute('autocomplete', 'name');
        expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('autocomplete', 'email');
    });
});
