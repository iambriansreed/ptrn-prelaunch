import { SelectField } from '.';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { render, screen } from '-/rtl/util';

const COUNTRIES = [
    { value: 'ca', label: 'Canada' },
    { value: 'mx', label: 'Mexico' },
];

const TestBed = () => (
    <SelectField label="Example field label" name="example-field-name" onChange={() => {}} options={[]} value="" />
);

describe('SelectField (RTL)', () => {
    it('has no basic a11y issues', hasNoBasicA11yIssues(<TestBed />));

    it('renders', () => {
        const { getAllByLabelText } = render(<TestBed />);

        expect(getAllByLabelText('Example field label')[0]).toBeInTheDocument();
    });

    // Each select's own "Select one" aria-label used to win over its label, so two on a form sounded the same.
    it('names each select by its label and then its value, so two on one form are told apart', () => {
        const { rerender } = render(
            <form>
                <SelectField label="Country" name="country" onChange={() => {}} options={COUNTRIES} value="" />
                <SelectField label="Region" name="region" onChange={() => {}} options={COUNTRIES} value="" />
            </form>,
        );

        expect(screen.getByRole('combobox', { name: 'Country Select one' })).toBeInTheDocument();
        expect(screen.getByRole('combobox', { name: 'Region Select one' })).toBeInTheDocument();

        rerender(
            <form>
                <SelectField label="Country" name="country" onChange={() => {}} options={COUNTRIES} value="ca" />
                <SelectField label="Region" name="region" onChange={() => {}} options={COUNTRIES} value="" />
            </form>,
        );
        expect(screen.getByRole('combobox', { name: 'Country Canada' })).toBeInTheDocument();
    });

    it(
        'has no basic a11y issues with two selects on one form',
        hasNoBasicA11yIssues(
            <form>
                <SelectField label="Country" name="country" onChange={() => {}} options={COUNTRIES} value="mx" />
                <SelectField label="Region" name="region" onChange={() => {}} options={COUNTRIES} value="" />
            </form>,
        ),
    );
});
