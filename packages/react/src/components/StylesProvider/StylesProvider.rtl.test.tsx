import { act, render } from '@testing-library/react';
import { StylesProvider } from './StylesProvider';
import { THEME_STYLES } from './themeStyles';
import { UIProvider } from '-/components/UIProvider';
import { useUIContext } from '-/hooks/useUIContext';
import { ColorTheme } from '-/utils/uiContext';

// StylesProvider loaded all 14 themes up front, about 515 KB of an app's bundle, though a page shows one at a time.
describe('StylesProvider (RTL)', () => {
    const originals = { ...THEME_STYLES };
    let loaded: string[];
    let setTheme: (theme: ColorTheme) => void = () => {};

    function ThemeSetter() {
        setTheme = useUIContext().setTheme;
        return null;
    }

    beforeEach(() => {
        loaded = [];
        for (const name of Object.keys(THEME_STYLES) as (keyof typeof THEME_STYLES)[]) {
            THEME_STYLES[name] = () => {
                loaded.push(name);
                return Promise.resolve();
            };
        }
    });

    afterEach(() => {
        Object.assign(THEME_STYLES, originals);
    });

    it('loads no other theme while the page is on the default theme or its dark version', () => {
        render(
            <UIProvider>
                <StylesProvider />
                <ThemeSetter />
            </UIProvider>,
        );
        act(() => setTheme('default-dark'));
        expect(loaded).toEqual([]);
    });

    it('loads a theme when the app first switches to it', () => {
        render(
            <UIProvider>
                <StylesProvider />
                <ThemeSetter />
            </UIProvider>,
        );
        act(() => setTheme('forest-dark'));
        expect(loaded).toEqual(['forest-dark']);
    });

    it('loads the themes passed in themes at once, for a part of the page that sets its own data-uswds-theme', () => {
        render(
            <UIProvider>
                <StylesProvider themes={['plum', 'clay-dark']} />
            </UIProvider>,
        );
        expect([...loaded].sort()).toEqual(['clay-dark', 'plum']);
    });

    it('works outside UIProvider, loading only the themes passed in themes', () => {
        render(<StylesProvider themes={['lagoon']} />);
        expect(loaded).toEqual(['lagoon']);
    });

    it('loads every theme with themes="all"', () => {
        render(
            <UIProvider>
                <StylesProvider themes="all" />
            </UIProvider>,
        );
        expect([...loaded].sort()).toEqual(Object.keys(THEME_STYLES).sort());
    });
});
