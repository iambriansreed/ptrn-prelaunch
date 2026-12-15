import { DatePickerField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => (
    <DatePickerField label="Example field label" name="example-field-name" onChange={() => {}} value="" />
);

describe('DatePickerField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    // Each input's default "Enter or choose date" aria-label used to win over its label.
    it('names each date input by its label, so two on one form are told apart', () => {
        render(
            <form>
                <DatePickerField label="Check in" name="check-in" onChange={() => {}} value="" />
                <DatePickerField label="Check out" name="check-out" onChange={() => {}} value="" />
            </form>,
        );

        expect(screen.getByRole('textbox', { name: 'Check in' })).toHaveAttribute('name', 'check-in');
        expect(screen.getByRole('textbox', { name: 'Check out' })).toHaveAttribute('name', 'check-out');
        expect(screen.queryByRole('textbox', { name: 'Enter or choose date' })).not.toBeInTheDocument();
    });
});
