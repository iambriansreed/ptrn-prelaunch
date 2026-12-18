/* eslint-disable react/no-multi-comp */
import { SvgAccountCircle } from '@ptrn/icons/AccountCircle';
import { SvgArrowForward } from '@ptrn/icons/ArrowForward';
import { SvgHelp } from '@ptrn/icons/Help';
import { SvgInfoOutline } from '@ptrn/icons/InfoOutline';
import { SvgLocalLibrary } from '@ptrn/icons/LocalLibrary';
import { SvgLogout } from '@ptrn/icons/Logout';
import { SvgSettings } from '@ptrn/icons/Settings';
import { SvgVerified } from '@ptrn/icons/Verified';
import { meta as ICONS_META } from '@ptrn/icons/meta';
import { Avatar } from '@ptrn/react/Avatar/Avatar';
import { AvatarGroup } from '@ptrn/react/AvatarGroup/AvatarGroup';
import { Button } from '@ptrn/react/Button/Button';
import { CheckboxOption } from '@ptrn/react/CheckboxOption/CheckboxOption';
import { DatePickerField } from '@ptrn/react/DatePickerField/DatePickerField';
import { Divider } from '@ptrn/react/Divider/Divider';
import { Input } from '@ptrn/react/Input/Input';
import { InputField } from '@ptrn/react/InputField/InputField';
import { ListItem } from '@ptrn/react/ListItem/ListItem';
import { Menu } from '@ptrn/react/Menu/Menu';
import { ProgressBar } from '@ptrn/react/ProgressBar/ProgressBar';
import { ProgressCircle } from '@ptrn/react/ProgressCircle/ProgressCircle';
import { RadioGroupField } from '@ptrn/react/RadioGroupField/RadioGroupField';
import { SearchBar } from '@ptrn/react/SearchBar/SearchBar';
import { SegmentedControl } from '@ptrn/react/SegmentedControl/SegmentedControl';
import { SelectField } from '@ptrn/react/SelectField/index';
import { Slider } from '@ptrn/react/Slider/Slider';
import { Switch } from '@ptrn/react/Switch/Switch';
import { TextareaField } from '@ptrn/react/TextareaField/TextareaField';
import { TimePickerField } from '@ptrn/react/TimePickerField/TimePickerField';
import { Tooltip } from '@ptrn/react/Tooltip/Tooltip';
import { LIGHT_THEMES, isDarkTheme, lightThemeOf, withDarkMode } from '@ptrn/react/utils/uiContext';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { InstallCommand } from 'src/components/InstallCommand';
import { Page } from 'src/components/Page';
import { ThemeModeIcon } from 'src/components/ThemeModeIcon';
import { componentsMeta } from 'src/meta';
import { action } from 'src/utils/actions';
import { useGlobalState } from 'src/utils/globalState';
import { isReleased } from 'src/utils/phases';
import { THEME_LABELS } from 'src/utils/themes';

import 'src/docs/welcome.scss';

type StateType = Date | string[] | boolean | number | string;

/** The counts in the hero's margin, from the same metadata the components overview and the icons page read. */
const COMPONENT_COUNT = componentsMeta.filter(
    (component) => component.phase !== 'Utility' && isReleased(component),
).length;
const ICON_COUNT = ICONS_META.length;

/**
 * What ptrn takes from the U.S. Web Design System, as a numbered ledger rather than a row of cards. Each claim is in
 * NOTICE.md or the CI matrix, and each row links to the page that proves it.
 */
const USWDS_FACTS = [
    {
        title: 'Design tokens',
        text: 'Exported from the USWDS Design Kit in Figma: color, type, spacing and radius, in seven themes.',
        to: '/tokens',
        link: 'Read the token catalog',
    },
    {
        title: 'Icons',
        text: 'The USWDS 3.14.0 icon set, one import each, so a bundle carries only the icons it uses.',
        to: '/icons',
        link: 'Browse the icons',
    },
    {
        title: 'Accessibility',
        text: 'Every component is checked with axe in every theme, light and dark, and its page shows the result.',
        to: '/components',
        link: 'See the components',
    },
];

/** The packages, as a table: what each holds and where its docs start. */
const PACKAGES = [
    { name: '@ptrn/react', holds: 'React components, hooks and utilities.', to: '/components' },
    { name: '@ptrn/web', holds: 'The same components as framework-free custom elements.', to: '/components' },
    { name: '@ptrn/styles', holds: 'Tokens, themes, the shared reset and USWDS prose styles.', to: '/styles' },
    { name: '@ptrn/icons', holds: 'The USWDS icon set as React components.', to: '/icons' },
    { name: '@ptrn/mcp', holds: 'A Model Context Protocol server for coding assistants.', to: '/ai-readiness' },
];

/**
 * The light themes' stylesheets, for the swatches in the specimen's theme list. The site loads a theme only once it is
 * picked (StylesProvider), so without these every swatch would show the default theme's colors. Each sets its tokens on
 * `[data-uswds-theme="name"]`, which is what the swatch carries; the page itself keeps the theme on `<html>`.
 */
const SWATCH_STYLES = [
    () => import('@ptrn/styles/themes/project-theme.css'),
    () => import('@ptrn/styles/themes/forest.css'),
    () => import('@ptrn/styles/themes/lagoon.css'),
    () => import('@ptrn/styles/themes/plum.css'),
    () => import('@ptrn/styles/themes/berry.css'),
    () => import('@ptrn/styles/themes/clay.css'),
];

/** Loads the swatch stylesheets once the theme list comes near the screen, so a visit that never scrolls skips them. */
function useSwatchStyles() {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                observer.disconnect();
                SWATCH_STYLES.forEach((load) => void load());
            },
            { rootMargin: '400px' },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    return ref;
}

/** A numbered part of the home page: its label hangs in the left margin, its content takes the wide column. */
function Part({
    number,
    title,
    intro,
    aside,
    children,
    label,
    ...rest
}: {
    [key: `data-${string}`]: unknown;
    number: string;
    title: string;
    intro?: ReactNode;
    aside?: ReactNode;
    children: ReactNode;
    label?: string;
}) {
    const id = `part-${number}`;
    return (
        <section aria-labelledby={id} data-home-part {...rest}>
            <header data-home-part-head>
                <p aria-hidden data-home-part-number>
                    {number}
                </p>
                <h2 id={id} title={label || title}>
                    {title}
                </h2>
                {intro && <div data-home-part-intro>{intro}</div>}
                {aside}
            </header>
            <div data-home-part-body>{children}</div>
        </section>
    );
}

/** A caption over each live example in the specimen, as a printed manual labels its figures. */
function Figure({
    n,
    caption,
    children,
    ...rest
}: {
    [key: `data-${string}`]: unknown;
    n: number;
    caption: string;
    children: ReactNode;
}) {
    return (
        <figure data-specimen-figure {...rest}>
            <figcaption>
                <span data-figure-number>Fig. {n}</span> {caption}
            </figcaption>
            <div data-specimen-plate>{children}</div>
        </figure>
    );
}

export function Welcome() {
    const [state, setState] = useState<{ [key: string]: unknown }>({});

    const stateProps = <T extends StateType>(name: string, defaultValue?: T) => {
        return {
            value: (state[name] as T) || defaultValue,
            onChange: (value: T | undefined) => {
                setState((prevState) => ({
                    ...prevState,
                    [name]: value,
                }));
            },
            name,
        };
    };

    // The scheduling demo starts on today's date, in the month/day/year form the date pickers use.
    const now = new Date();
    const [month, day] = [now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0'));
    const today = `${month}/${day}/${now.getFullYear()}`;

    const { theme, setTheme } = useGlobalState();
    const themePickerRef = useSwatchStyles();

    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (audioRef.current && state.volume) {
            const volume = Number(state.volume) / 10;
            audioRef.current.volume = volume;
            if (volume > 0.1) audioRef.current.play();
            else audioRef.current.pause();
        }
    }, [state.volume]);

    return (
        <Page data-home>
            <audio autoPlay={!!state.volume} controls loop={!!state.volume} ref={audioRef} style={{ display: 'none' }}>
                <track kind="captions" />
                <source src="/audio-test.mp3" type="audio/mpeg" />
            </audio>

            <section aria-labelledby="home-title" data-home-hero>
                <p data-hero-eyebrow>Built on the U.S. Web Design System</p>
                <h2 data-hero-title id="home-title" title="ptrn">
                    The federal design system, as components you can install.
                </h2>
                <div data-hero-lede-block>
                    <p data-hero-lede>
                        React components and Web Components made from the tokens, icons and type of the{' '}
                        <strong>U.S. Web Design System</strong>, with seven themes, each in light and dark.
                    </p>
                    <InstallCommand />
                    <div data-hero-actions>
                        <Button as="a" href="/get-started" label="Get started" variant="primary" />
                        <Link data-hero-link to="/components">
                            Browse {COMPONENT_COUNT} components <SvgArrowForward aria-hidden />
                        </Link>
                    </div>
                </div>
                <dl aria-label="ptrn in numbers" data-hero-figures>
                    <div>
                        <dt>Components</dt>
                        <dd>{COMPONENT_COUNT}</dd>
                    </div>
                    <div>
                        <dt>Icons</dt>
                        <dd>{ICON_COUNT}</dd>
                    </div>
                    <div>
                        <dt>Themes</dt>
                        <dd>{LIGHT_THEMES.length * 2}</dd>
                    </div>
                </dl>
            </section>

            <Part
                data-uswds-facts
                intro={
                    <p>
                        ptrn does not invent a visual language. It packages the one the U.S. government already tested
                        with the public, and keeps it in step with the Figma kit.
                    </p>
                }
                label="What ptrn takes from USWDS"
                number="01"
                title="What comes from USWDS"
            >
                <ol data-ledger>
                    {USWDS_FACTS.map(({ title, text, to, link }, index) => (
                        <li key={title}>
                            <span aria-hidden data-ledger-number>
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                            <Link data-ledger-link to={to}>
                                {link} <SvgArrowForward aria-hidden />
                            </Link>
                        </li>
                    ))}
                </ol>
            </Part>

            <Part
                aside={
                    <div data-theme-picker ref={themePickerRef}>
                        <p data-theme-picker-label id="theme-picker-label">
                            Theme
                        </p>
                        <ul aria-labelledby="theme-picker-label">
                            {LIGHT_THEMES.map((name) => {
                                const current = lightThemeOf(theme) === name;
                                return (
                                    <li key={name}>
                                        <button
                                            aria-pressed={current}
                                            data-theme-option
                                            onClick={() => setTheme(withDarkMode(name, isDarkTheme(theme)))}
                                            type="button"
                                        >
                                            <span aria-hidden data-swatch data-uswds-theme={name} />
                                            {THEME_LABELS[name]}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                }
                data-specimen
                intro={
                    <p>
                        Everything on this sheet is a live ptrn component. Pick a theme and the tokens repaint it; the
                        sun and moon in the header switch it to dark.
                    </p>
                }
                number="02"
                title="Specimen"
            >
                <div data-specimen-sheet>
                    <Figure caption="A checkout form" data-figure="form" n={1}>
                        <form
                            data-specimen-form
                            onSubmit={(e) => {
                                e.preventDefault();
                                console.log(
                                    'Form submitted with state:',
                                    JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
                                );
                            }}
                        >
                            <fieldset>
                                <legend>Payment method</legend>
                                <p>All payments are secure and encrypted.</p>
                                <InputField
                                    label="Name on card"
                                    size="small"
                                    {...stateProps<string>('payment-name')}
                                    placeholder="Maya Patel"
                                />
                                <div data-field-row="wide-narrow">
                                    <InputField
                                        label="Card number"
                                        size="small"
                                        {...stateProps<string>('payment-card-number')}
                                        placeholder="1234 5678 9012 3456"
                                        type="number"
                                    />
                                    <InputField
                                        label="Security code"
                                        size="small"
                                        {...stateProps<string>('payment-cvv')}
                                        placeholder="123"
                                    />
                                </div>
                                <div data-field-row="even">
                                    <SelectField
                                        label="Expiration month"
                                        size="small"
                                        {...stateProps<string>('payment-expiration')}
                                        options={Array.from({ length: 12 }, (_, i) => ({
                                            label: (i + 1).toString().padStart(2, '0'),
                                            value: (i + 1).toString().padStart(2, '0'),
                                        }))}
                                        placeholder="MM"
                                        scrollLimit={5}
                                    />
                                    <SelectField
                                        label="Expiration year"
                                        size="small"
                                        {...stateProps<string>('payment-expiration-year')}
                                        options={Array.from({ length: 10 }, (_, i) => {
                                            const year = new Date().getFullYear() + i;
                                            return { label: year.toString(), value: year.toString() };
                                        })}
                                        placeholder="YYYY"
                                        scrollLimit={5}
                                    />
                                </div>
                            </fieldset>
                            <fieldset>
                                <legend>Billing address</legend>
                                <CheckboxOption
                                    label="Same as shipping address"
                                    {...stateProps<boolean>('same-as-shipping')}
                                    checked={state['same-as-shipping'] as boolean}
                                    style={{ '--list-item-height': 'auto' }}
                                    value="true"
                                />
                            </fieldset>
                            <TextareaField
                                label="Comments"
                                maxRows={2}
                                minRows={2}
                                size="small"
                                {...stateProps<string>('comments')}
                                placeholder="Leave the package at the side door."
                            />
                            <div data-form-actions>
                                <Button label="Submit" type="submit" variant="primary" />
                                <Button label="Cancel" onClick={() => {}} type="button" variant="secondary" />
                            </div>
                        </form>
                    </Figure>

                    <Figure caption="An account menu" data-figure="menu" n={2}>
                        <Menu style={{ zIndex: 'unset', padding: 'var(--usa-spacing-1)' }} width="100%">
                            <ListItem
                                label="Maya Patel"
                                leading={<Avatar image="/avatar-01.png" name="Maya Patel" />}
                                subText="maya.patel@example.com"
                            />
                            <Divider inset={2} padding />
                            <ListItem href="#/my-profile" label="My profile" leading={<SvgAccountCircle />} />
                            <ListItem href="#/settings" label="Settings" leading={<SvgSettings />} />
                            <ListItem
                                as="label"
                                label="Dark mode"
                                leading={<ThemeModeIcon dark={isDarkTheme(theme)} />}
                                trailing={
                                    <Switch
                                        aria-label="Toggle dark mode"
                                        checked={isDarkTheme(theme)}
                                        name="dark-mode"
                                        onChange={() => {
                                            setTheme(withDarkMode(theme, !isDarkTheme(theme)));
                                        }}
                                        value="dark-mode"
                                    />
                                }
                            />
                            <Divider inset={2} padding={false} thickness="light" />
                            <ListItem
                                href="#/guide-tutorial"
                                label="Guide and tutorial"
                                leading={<SvgLocalLibrary />}
                            />
                            <ListItem href="#/help-center" label="Help center" leading={<SvgHelp />} />
                            <Divider inset={2} padding />
                            <ListItem href="#/go-premium" label="Go premium" leading={<SvgVerified />} />
                            <ListItem
                                label="Log out"
                                leading={<SvgLogout />}
                                onClick={() => {
                                    action('Log out clicked');
                                }}
                                role="button"
                            />
                        </Menu>
                    </Figure>

                    <Figure caption="A team" data-figure="team" n={3}>
                        <div data-specimen-team>
                            <AvatarGroup
                                items={[
                                    { name: 'Maya Patel', image: '/avatar-01.png' },
                                    { name: 'Marcus Bell', initials: 'MB', color: 'warning' },
                                    { name: 'Sofia Martinez', image: '/avatar-03.png' },
                                    { name: 'Daniel Okafor', image: '/avatar-04.png' },
                                    { name: 'Elena Rossi', image: '/avatar-05.png' },
                                    { name: 'Kwame Mensah', image: '/avatar-06.png' },
                                    { name: 'Aiko Tanaka', initials: 'AT', color: 'info' },
                                    { name: 'Omar Haddad', initials: 'OH', color: 'error' },
                                    { name: 'Fatima Rahman', initials: 'FR', color: 'accent-cool' },
                                    { name: 'Liam Murphy', initials: 'LM', color: 'secondary' },
                                ]}
                                max={5}
                                size="medium"
                                variant="stacked"
                            />
                            <div>
                                <p data-specimen-title>Team members</p>
                                <p>Choose who can view and edit this project.</p>
                            </div>
                            <Button label="Manage team" size="small" variant="secondary" />
                        </div>
                    </Figure>

                    <Figure caption="A schedule" data-figure="schedule" n={4}>
                        <div data-specimen-stack>
                            <div data-field-row="date-time">
                                <DatePickerField label="Meeting date" {...stateProps<string>('meeting-date', today)} />
                                <TimePickerField
                                    label="Meeting time"
                                    {...stateProps<string>('meeting-start', '09:30')}
                                />
                            </div>
                            <div data-field-row="date-time">
                                <DatePickerField
                                    label="Follow-up date"
                                    {...stateProps<string>('follow-up-date', today)}
                                />
                                <TimePickerField
                                    label="Follow-up time"
                                    {...stateProps<string>('follow-up-start', '14:00')}
                                />
                            </div>
                            <SegmentedControl
                                {...stateProps<string>('content-type', 'posts')}
                                label="Content type"
                                options={[
                                    { label: 'Posts', value: 'posts' },
                                    { label: 'Media', value: 'media' },
                                    { label: 'Pages', value: 'pages' },
                                    { label: 'Comments', value: 'comments' },
                                ]}
                                value={(state['content-type'] as string) || 'posts'}
                                width="fill"
                            />
                        </div>
                    </Figure>

                    <Figure caption="Feedback and input" data-figure="feedback" n={5}>
                        <div data-specimen-stack>
                            <ProgressBar completion={75} label="Uploading files..." size="large" />
                            <Slider
                                {...stateProps<number>('volume')}
                                label="Volume"
                                max={10}
                                min={0}
                                step={0.1}
                                value={state.volume as number | undefined}
                            />
                            <SearchBar
                                size="small"
                                {...stateProps<string>('search')}
                                placeholder="Search"
                                trailing={<span data-muted>12 results</span>}
                            />
                            <Input
                                showClearButton={false}
                                size="small"
                                {...stateProps<string>('http')}
                                leading="https://"
                                trailing={
                                    <Tooltip label="The address of your website">
                                        {(triggerProps) => <SvgInfoOutline {...triggerProps} />}
                                    </Tooltip>
                                }
                            />
                            <ProgressCircle label="Loading..." labelPosition="right" size="small" />
                        </div>
                    </Figure>

                    <Figure caption="A choice" data-figure="choice" n={6}>
                        <RadioGroupField
                            label="Select your preferred contact method"
                            {...stateProps<string>('contact-method')}
                            aria-label="Choose a contact method"
                            helperText="How should we reach you for important updates?"
                            options={[
                                {
                                    label: 'Email',
                                    value: 'email',
                                    description: 'We will send notifications to your email.',
                                },
                                {
                                    label: 'Phone',
                                    value: 'phone',
                                    description: 'We will call or text your phone number.',
                                },
                                {
                                    label: 'None',
                                    value: 'none',
                                    description: 'You will not receive notifications.',
                                },
                            ]}
                            {...stateProps<string>('radio-example', 'phone')}
                        />
                    </Figure>
                </div>
            </Part>

            <Part
                data-packages
                intro={<p>Install the ones you need. They share one set of tokens, so they look the same together.</p>}
                number="03"
                title="Packages"
            >
                <table data-packages-table>
                    <thead>
                        <tr>
                            <th scope="col">Package</th>
                            <th scope="col">Holds</th>
                        </tr>
                    </thead>
                    <tbody>
                        {PACKAGES.map(({ name, holds, to }) => (
                            <tr key={name}>
                                <th scope="row">
                                    <Link to={to}>
                                        <code>{name}</code>
                                    </Link>
                                </th>
                                <td>{holds}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Part>

            <section aria-label="Start here" data-home-closing>
                <p data-closing-line>
                    One page takes an app from <code>npm install</code> to its first themed component.
                </p>
                <Button as="a" href="/get-started" label="Read the get-started guide" variant="primary" />
            </section>
        </Page>
    );
}
