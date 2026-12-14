import { UIProviderProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

export const presets: Preset<UIProviderProps>[] = [];

export const UIProviderExample: ComponentExample<UIProviderProps> = {
    defaultState: {},
    disableProps: [],
    presets,
    sections: [
        {
            title: 'Theme switching',
            content: ({ Syntax }) => (
                <div style={{}}>
                    <Syntax
                        code={`// A theme menu and a dark mode button. Every theme has a dark version, so the button keeps the colors.
import { useUIContext } from '@ptrn/react/hooks/useUIContext';
import { LIGHT_THEMES, LightTheme, isDarkTheme, lightThemeOf, withDarkMode } from '@ptrn/react/utils/uiContext';

export function ThemeSwitcher() {
    const { theme, setTheme } = useUIContext();
    const dark = isDarkTheme(theme);

    return (
        <div>
            <select
                aria-label="Theme"
                onChange={(event) => setTheme(withDarkMode(event.target.value as LightTheme, dark))}
                value={lightThemeOf(theme)}
            >
                {LIGHT_THEMES.map((name) => (
                    <option key={name}>{name}</option>
                ))}
            </select>
            <button onClick={() => setTheme(withDarkMode(theme, !dark))}>
                {dark ? 'Light mode' : 'Dark mode'}
            </button>
        </div>
    );
}`}
                        language="typescript"
                    />
                </div>
            ),
        },
        {
            title: 'Responsive helpers',
            content: ({ Syntax }) => (
                <div style={{}}>
                    <Syntax
                        code={`// Example usage of isMobile, isTablet, and isDesktop
import { useUIContext } from '@ptrn/react/hooks/useUIContext';

export function ResponsiveComponent() {
    const {isMobile, isTablet, isDesktop} = useUIContext();

    return (
        <div>
            {isMobile && <p>This is a mobile device.</p>}
            {isTablet && <p>This is a tablet device.</p>}
            {isDesktop && <p>This is a desktop device.</p>}
        </div>
    );
}`}
                        language="typescript"
                    />
                </div>
            ),
        },
    ],
    variants: {},
};
