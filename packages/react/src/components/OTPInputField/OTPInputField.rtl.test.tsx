import { OTPInputField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const TestBed = () => (
    <OTPInputField defaultValue="" label="Example field label" name="example-field-name" onChange={() => {}} />
);

describe('OTPInputField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    // The default "OTP input" aria-label used to win over the label, on the group and on every cell.
    it('names the group and each cell by the label', () => {
        render(<OTPInputField defaultValue="" label="Verification code" length={4} name="code" onChange={() => {}} />);

        expect(screen.getByRole('group', { name: 'Verification code' })).toBeInTheDocument();
        screen.getAllByRole('textbox').forEach((cell, index) => {
            expect(cell).toHaveAccessibleName(`Verification code digit ${index + 1}`);
        });
    });
});
