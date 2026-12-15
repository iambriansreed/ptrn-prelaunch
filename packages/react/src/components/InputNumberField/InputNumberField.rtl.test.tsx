import { InputNumberField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => (
    <InputNumberField label="Example field label" name="example-field-name" onChange={() => {}} value={0} />
);

describe('InputNumberField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    // Each input's default "Input number" aria-label used to win over its label.
    it('names each number input by its label, so two on one form are told apart', () => {
        render(
            <form>
                <InputNumberField label="Adults" name="adults" onChange={() => {}} value={2} />
                <InputNumberField label="Children" name="children" onChange={() => {}} value={0} />
            </form>,
        );

        expect(screen.getByRole('spinbutton', { name: 'Adults' })).toHaveValue(2);
        expect(screen.getByRole('spinbutton', { name: 'Children' })).toHaveValue(0);
        expect(screen.queryByRole('spinbutton', { name: 'Input number' })).not.toBeInTheDocument();
    });
});
