import { InputPhoneField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => (
    <InputPhoneField label="Example field label" name="example-field-name" onChange={() => {}} value="" />
);

describe('InputPhoneField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    // Each input's default "Phone number input" aria-label used to win over its label.
    it('names each phone input by its label, so two on one form are told apart', () => {
        render(
            <form>
                <InputPhoneField label="Home phone" name="home" onChange={() => {}} value="" />
                <InputPhoneField label="Work phone" name="work" onChange={() => {}} value="" />
            </form>,
        );

        expect(screen.getByRole('textbox', { name: 'Home phone' })).toHaveAttribute('name', 'home');
        expect(screen.getByRole('textbox', { name: 'Work phone' })).toHaveAttribute('name', 'work');
    });

    it('passes autoComplete to the input', () => {
        render(<InputPhoneField autoComplete="tel" label="Phone" name="phone" onChange={() => {}} value="" />);

        expect(screen.getByRole('textbox', { name: 'Phone' })).toHaveAttribute('autocomplete', 'tel');
    });
});
