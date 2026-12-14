import { jest } from '@jest/globals';
import { Card } from './Card';
import { spec } from './spec';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { describeBehaviors } from '-/rtl/spec';
import { render, screen } from '-/rtl/util';

const Content = () => (
    <>
        <h3 id="card-title">Project report</h3>
        <p>The latest numbers are ready for your review.</p>
    </>
);
const card = () => document.querySelector('[data-ptrn="card"]') as HTMLElement;

describe('Card', () => {
    it('renders', () => {
        render(
            <Card variant="elevated">
                <Content />
            </Card>,
        );

        expect(screen.getByText('Project report')).toBeInTheDocument();
    });
});

describeBehaviors(spec, {
    'renders-children': () => {
        render(
            <Card>
                <Content />
            </Card>,
        );

        expect(card()).toContainElement(screen.getByText('Project report'));
        expect(card()).toContainElement(screen.getByText('The latest numbers are ready for your review.'));
    },
    variants: () => {
        const { rerender } = render(<Card>Content</Card>);
        expect(card()).toHaveAttribute('data-variant', 'elevated');

        rerender(<Card variant="outlined">Content</Card>);
        expect(card()).toHaveAttribute('data-variant', 'outlined');
    },
    'passes-attributes': () => {
        render(
            <Card aria-labelledby="card-title" data-testid="card" role="region" style={{ width: 400 }}>
                <Content />
            </Card>,
        );

        expect(screen.getByRole('region', { name: 'Project report' })).toBe(card());
        expect(card()).toHaveAttribute('data-testid', 'card');
        expect(card()).toHaveStyle({ width: '400px' });
    },
    'inner-ref': () => {
        const innerRef = jest.fn();
        render(<Card innerRef={innerRef}>Content</Card>);

        expect(innerRef).toHaveBeenCalledWith(card());
    },
    'axe-clean': hasNoBasicA11yIssues(
        <Card aria-labelledby="card-title" role="region">
            <Content />
        </Card>,
    ),
});
