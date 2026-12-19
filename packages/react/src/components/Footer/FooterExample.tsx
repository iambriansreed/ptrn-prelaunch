import { FooterLink, FooterProps, FooterSocialLink } from '.';
import { Button } from '-/components/Button';
import { ExampleSeal } from '-/components/ExamplePlaceholder';
import { ComponentExampleFn, Preset } from '-/utils/demo';

const href = (label: string) => `#${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
const link = (label: string, children?: string[]): FooterLink => ({
    label,
    href: href(label),
    links: children?.map((child) => ({ label: child, href: href(`${label} ${child}`) })),
});

const links: FooterLink[] = [
    link('Topics', ['Benefits', 'Health care', 'Housing', 'Education']),
    link('Services', ['Apply online', 'Check your status', 'Find an office']),
    link('Data', ['Open data', 'Reports', 'Research']),
    link('About us', ['Leadership', 'Careers', 'Newsroom', 'Contact us']),
];

const social: FooterSocialLink[] = [
    { network: 'facebook', href: '#facebook' },
    { network: 'x', href: '#x' },
    { network: 'youtube', href: '#youtube' },
    { network: 'instagram', href: '#instagram' },
    { network: 'rss', href: '#rss' },
];

const contact = { contactHeading: 'Agency Contact Center', phone: '(800) 555-0100', email: 'info@agency.gov' };

export const presets: Preset<FooterProps>[] = [
    { label: 'Slim', propState: { variant: 'slim', links, agency: 'Federal Agency Name', social: [], ...contact } },
    { label: 'Medium', propState: { variant: 'medium', links, agency: 'Federal Agency Name', social, ...contact } },
    { label: 'Big', propState: { variant: 'big', links, agency: 'Federal Agency Name', social, ...contact } },
];

/** The big footer's sign-up form: the kind of thing `children` is for. */
function SignUp() {
    return (
        <form
            aria-labelledby="footer-sign-up"
            onSubmit={(event) => event.preventDefault()}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--usa-spacing-1)' }}
        >
            <h2 id="footer-sign-up" style={{ margin: 0, font: 'inherit', fontWeight: 700 }}>
                Sign up for email updates
            </h2>
            <label htmlFor="footer-sign-up-email">Your email address</label>
            <input
                id="footer-sign-up-email"
                style={{
                    height: 40,
                    padding: '0 var(--usa-spacing-1)',
                    border: '1px solid var(--theme-color-base-dark)',
                    borderRadius: 'var(--theme-border-radius-md)',
                    font: 'inherit',
                }}
                type="email"
            />
            <div>
                <Button label="Sign up" type="submit" />
            </div>
        </form>
    );
}

export const FooterExample: ComponentExampleFn<FooterProps> = () => ({
    containerStyle: { width: '100%', padding: 0, alignItems: 'stretch' },
    defaultState: { variant: 'medium', links, agency: 'Federal Agency Name', social, ...contact },
    presets,
    render: ({ props, Component }) => (
        <Component {...props} logo={<ExampleSeal />}>
            {props.variant === 'big' ? <SignUp /> : undefined}
        </Component>
    ),
    variants: false,
});
