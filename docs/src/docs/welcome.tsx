import 'src/components/home/home.scss';

import { Button } from '@ptrn/react/Button/Button';
import { SegmentedControl } from '@ptrn/react/SegmentedControl/SegmentedControl';
import { LIGHT_THEMES, LightTheme, isDarkTheme, lightThemeOf, withDarkMode } from '@ptrn/react/utils/uiContext';
import { THEME_LABELS } from 'src/components/Nav';
import { Page } from 'src/components/Page';
import { Hero } from 'src/components/home/Hero';
import { useGlobalState } from 'src/utils/globalState';

/** What ptrn takes from the U.S. Web Design System, under the hero. Each claim is in NOTICE.md or the CI matrix. */
const USWDS_FACTS = [
    { title: 'Design tokens', text: 'Exported from the USWDS Design Kit in Figma.' },
    { title: 'Icons', text: 'The USWDS 3.14.0 icon set, one import each.' },
    { title: 'Accessibility', text: 'Every component checked with axe in every theme.' },
];

export function Welcome() {
    const { theme, setTheme } = useGlobalState();

    return (
        <Page style={{ padding: 0, maxWidth: 'none' }}>
            <Hero />

            <section aria-labelledby="home-story-title" data-home-story id="home-story">
                <h2 data-home-story-title id="home-story-title">
                    Everything behind that headline is a live component.
                </h2>
                <p data-home-story-text>
                    Not a screenshot. The calendar, the switches, the stepper and the rest are ptrn, rendered in your
                    browser in the theme you picked. Try another one: the pattern, this page and the header all follow.
                </p>
                <SegmentedControl
                    label="Theme"
                    onChange={(next) => {
                        if (next) setTheme(withDarkMode(next as LightTheme, isDarkTheme(theme)));
                    }}
                    options={LIGHT_THEMES.map((name) => ({ label: THEME_LABELS[name], value: name }))}
                    value={lightThemeOf(theme)}
                />
            </section>

            <section aria-label="What ptrn takes from USWDS" data-uswds-facts>
                <ol>
                    {USWDS_FACTS.map(({ title, text }, index) => (
                        <li key={title}>
                            <span aria-hidden="true" data-fact-index>
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="home-next-title" data-home-next>
                <h2 id="home-next-title">Start with one component.</h2>
                <p>Install the package, import a Button, and the rest of the system is there when you need it.</p>
                <div data-hero-actions>
                    <Button as="a" href="/get-started" label="Get started" variant="primary" />
                    <Button as="a" href="/components" label="Browse components" variant="secondary" />
                </div>
            </section>
        </Page>
    );
}
