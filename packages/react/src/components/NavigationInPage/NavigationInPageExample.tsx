import { NavigationInPageProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

export const presets: Preset<NavigationInPageProps>[] = [
    {
        label: 'Read from the page',
        designPattern:
            'A long guide with h2 sections and h3 steps. Scroll the article and the current section follows; pick a section to jump to it.',
        propState: {},
    },
    {
        label: 'Sections only',
        designPattern: 'Only the h2 sections, for a page whose subsections would make the list too long.',
        propState: { headingSelector: 'h2' },
    },
    {
        label: 'Given items',
        designPattern: 'The sections passed in, for server rendering or headings that are not in the DOM yet.',
        propState: {
            items: [
                { label: 'Before you apply', href: '#before-you-apply' },
                { label: 'Apply in person', href: '#apply-in-person' },
                { label: 'Gather your documents', href: '#gather-your-documents', level: 3 },
                { label: 'Pay the fees', href: '#pay-the-fees', level: 3 },
                { label: 'Track your application', href: '#track-your-application' },
            ],
        },
    },
];

// Heading sizes for a page of body copy, not the docs site's display headings.
const h2 = { fontSize: 22, lineHeight: 1.3, margin: '24px 0 8px' };
const h3 = { fontSize: 18, lineHeight: 1.3, margin: '20px 0 8px' };

const paragraph = (
    <p style={{ margin: '0 0 16px', maxWidth: '60ch', lineHeight: 1.6 }}>
        Plan for at least six weeks from the day you apply to the day your passport arrives. Expedited service shortens
        that to two or three weeks for an added fee, and an urgent trip within 14 days can be booked at an agency.
    </p>
);

/** A guide long enough to scroll, with h2 sections and h3 steps. */
const article = (articleId: string) => (
    <div
        aria-label="Apply for a passport"
        data-demo-article={articleId}
        role="region"
        style={{ flex: '1 1 0', minWidth: 0, height: 380, overflowY: 'auto', paddingRight: 16 }}
        // A region that scrolls must take focus, so keyboard users can scroll it.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
    >
        <h2 id="before-you-apply" style={{ ...h2, marginTop: 0 }}>
            Before you apply
        </h2>
        {paragraph}
        {paragraph}
        <h2 id="apply-in-person" style={h2}>
            Apply in person
        </h2>
        {paragraph}
        <h3 id="gather-your-documents" style={h3}>
            Gather your documents
        </h3>
        {paragraph}
        <h3 id="pay-the-fees" style={h3}>
            Pay the fees
        </h3>
        {paragraph}
        <h2 id="track-your-application" style={h2}>
            Track your application
        </h2>
        {paragraph}
        {paragraph}
        {paragraph}
    </div>
);

export const NavigationInPageExample: ComponentExample<NavigationInPageProps> = {
    containerStyle: { width: '100%' },
    defaultState: presets[0].propState,
    disableProps: ['contentSelector', 'items', 'sticky'],
    presets,
    render: ({ props, Component, id }) => (
        <div style={{ display: 'flex', gap: 32, width: '100%', alignItems: 'flex-start' }}>
            {article(id)}
            <div style={{ flex: '0 0 220px' }}>
                <Component {...props} contentSelector={`[data-demo-article="${id}"]`} sticky={false} />
            </div>
        </div>
    ),
    sections: [],
    variants: false,
};
