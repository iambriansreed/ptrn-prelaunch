import { SvgAccessibilityNew } from '@ptrn/icons/AccessibilityNew';
import { SvgAccountCircle } from '@ptrn/icons/AccountCircle';
import { SvgBuild } from '@ptrn/icons/Build';
import { SvgGridView } from '@ptrn/icons/GridView';
import { SvgHelp } from '@ptrn/icons/Help';
import { SvgInfoOutline } from '@ptrn/icons/InfoOutline';
import { SvgLocalLibrary } from '@ptrn/icons/LocalLibrary';
import { SvgLogout } from '@ptrn/icons/Logout';
import { SvgSettings } from '@ptrn/icons/Settings';
import { SvgVerified } from '@ptrn/icons/Verified';
import { Avatar } from '@ptrn/react/Avatar/Avatar';
import { AvatarGroup } from '@ptrn/react/AvatarGroup/AvatarGroup';
import { Button } from '@ptrn/react/Button/Button';
import { Card } from '@ptrn/react/Card/Card';
import { CheckboxOption } from '@ptrn/react/CheckboxOption/CheckboxOption';
import { DatePickerField } from '@ptrn/react/DatePickerField/DatePickerField';
import { Divider } from '@ptrn/react/Divider/Divider';
import { Flex } from '@ptrn/react/Flex';
import { Grid } from '@ptrn/react/Grid';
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
import { Txt } from '@ptrn/react/Txt/Txt';
import { isDarkTheme, withDarkMode } from '@ptrn/react/utils/uiContext';
import { useEffect, useRef, useState } from 'react';
import { InstallCommand } from 'src/components/InstallCommand';
import { Page } from 'src/components/Page';
import { ThemeModeIcon } from 'src/components/ThemeModeIcon';
import { action } from 'src/utils/actions';
import { useGlobalState } from 'src/utils/globalState';

type StateType = Date | string[] | boolean | number | string;

/** What ptrn takes from the U.S. Web Design System, under the hero. Each claim is in NOTICE.md or the CI matrix. */
const USWDS_FACTS = [
    { title: 'Design tokens', text: 'Exported from the USWDS Design Kit in Figma.', Icon: SvgBuild },
    { title: 'Icons', text: 'The USWDS 3.14.0 icon set, one import each.', Icon: SvgGridView },
    { title: 'Accessibility', text: 'Every component checked with axe in every theme.', Icon: SvgAccessibilityNew },
];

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
        <Page style={{ padding: '0', maxWidth: 'none' }}>
            <audio autoPlay={!!state.volume} controls loop={!!state.volume} ref={audioRef} style={{ display: 'none' }}>
                <track kind="captions" />
                <source src="/audio-test.mp3" type="audio/mpeg" />
            </audio>
            <section aria-labelledby="hero-title" data-hero>
                <div data-hero-inner>
                    <div data-hero-callout>
                        <p data-hero-eyebrow>Built on the U.S. Web Design System</p>
                        <h2 data-hero-title id="hero-title">
                            The foundation for your next project
                        </h2>
                        <p data-hero-lede>
                            Accessible components, design tokens and icons from the{' '}
                            <strong>U.S. Web Design System</strong>, ready to install, with light and dark themes.
                        </p>
                        <div data-hero-actions>
                            <Button as="a" href="/get-started" label="Get started" size="large" variant="primary" />
                            <Button
                                as="a"
                                href="/components"
                                label="View components"
                                size="large"
                                variant="secondary"
                            />
                        </div>
                    </div>
                    <div data-hero-install>
                        <p data-hero-install-title>Install</p>
                        <InstallCommand />
                    </div>
                </div>
            </section>
            <section aria-labelledby="uswds-facts-title" data-uswds-facts>
                <h2 data-section-title id="uswds-facts-title">
                    What ptrn takes from USWDS
                </h2>
                <ul data-graphic-list>
                    {USWDS_FACTS.map(({ title, text, Icon }) => (
                        <li key={title}>
                            <span aria-hidden="true" data-graphic-list-icon>
                                <Icon />
                            </span>
                            <div>
                                <Txt as="h3" variant="labels-large">
                                    {title}
                                </Txt>
                                <Txt as="p" variant="body-small">
                                    {text}
                                </Txt>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
            <section
                aria-label="Components at work"
                style={{
                    width: '100%',
                    maxWidth: '1280px',
                    margin: '0 auto',
                    // 40px around the demo grid on a desktop, 16px on a phone.
                    padding: 'var(--usa-spacing-5) clamp(var(--usa-spacing-2), 4vw, var(--usa-spacing-5))',
                }}
            >
                <Grid columns={3} gap="24" minColumnWidth="300px">
                    <Card
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--usa-spacing-2)',
                            padding: 'var(--usa-spacing-3)',
                            alignItems: 'flex-start',
                        }}
                        variant="outlined"
                    >
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                console.log(
                                    'Form submitted with state:',
                                    JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
                                );
                            }}
                            style={{ display: 'contents' }}
                        >
                            <Txt variant="labels-base">Payment method</Txt>
                            <Txt variant="body-small">All payments are secure and encrypted.</Txt>
                            <InputField
                                label="Name on card"
                                size="small"
                                {...stateProps<string>('payment-name')}
                                placeholder="Maya Patel"
                            />
                            <Grid columns={[3, 1]} gap="16" style={{ alignItems: 'end' }}>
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
                                    style={{ maxWidth: '90px' }}
                                />
                            </Grid>
                            <Grid columns={[4, 6]} gap="16" style={{ alignItems: 'end' }}>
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
                            </Grid>
                            <Divider />
                            <Txt variant="labels-base">Billing address</Txt>
                            <Txt variant="body-small">The address your card statements go to.</Txt>
                            <div>
                                <CheckboxOption
                                    label="Same as shipping address"
                                    {...stateProps<boolean>('same-as-shipping')}
                                    checked={state['same-as-shipping'] as boolean}
                                    style={{ '--list-item-height': 'auto' }}
                                    value="true"
                                />
                            </div>
                            <Divider />
                            <TextareaField
                                label="Comments"
                                maxRows={2}
                                minRows={2}
                                size="small"
                                {...stateProps<string>('comments')}
                                placeholder="Leave the package at the side door."
                            />
                            <Flex gap="8">
                                <Button label="Submit" type="submit" variant="primary" />
                                <Button label="Cancel" onClick={() => {}} type="button" variant="secondary" />
                            </Flex>
                        </form>
                    </Card>
                    <Flex align="flex-start" direction="column" gap="8">
                        <Card
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--usa-spacing-2)',
                                padding: 'var(--usa-spacing-3)',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center',
                            }}
                            variant="outlined"
                        >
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
                            <Txt variant="subheader-medium">Team members</Txt>
                            <Txt variant="body-small">Choose who can view and edit this project.</Txt>
                            <Button label="Manage team" variant="secondary" />
                        </Card>
                        <Flex
                            align="center"
                            direction="column"
                            gap="16"
                            style={{ padding: 'var(--usa-spacing-2)', alignContent: 'start' }}
                        >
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
                                trailing={<Txt style={{ color: 'var(--theme-color-base-medium)' }}>12 results</Txt>}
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
                        </Flex>
                        <Flex justify="center">
                            <ProgressCircle label="Loading..." labelPosition="right" size="small" />
                        </Flex>
                        <Divider />
                        <div>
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
                        </div>
                    </Flex>
                    <Flex align="flex-start" direction="column" gap="16">
                        <Grid columns={[1, 'auto']} gap="16">
                            <DatePickerField label="Meeting date" {...stateProps<string>('meeting-date', today)} />
                            <TimePickerField label="Meeting time" {...stateProps<string>('meeting-start', '09:30')} />
                        </Grid>
                        <Grid columns={[1, 'auto']} gap="16">
                            <DatePickerField label="Follow-up date" {...stateProps<string>('follow-up-date', today)} />
                            <TimePickerField
                                label="Follow-up time"
                                {...stateProps<string>('follow-up-start', '14:00')}
                            />
                        </Grid>
                        <Grid columns={[1, 'auto']} gap="16">
                            <DatePickerField label="Reminder date" {...stateProps<string>('reminder-date', today)} />
                            <TimePickerField label="Reminder time" {...stateProps<string>('reminder-time', '08:45')} />
                        </Grid>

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
                        <Menu
                            style={{ zIndex: 'unset', padding: 'var(--usa-spacing-1) var(--usa-spacing-1)' }}
                            width="100%"
                        >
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
                    </Flex>
                </Grid>
            </section>
        </Page>
    );
}
