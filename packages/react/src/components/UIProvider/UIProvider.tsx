import { useState, ReactNode } from 'react';
import { useDebounceState } from '-/hooks/useDebounceState';
import { useEventListener } from '-/hooks/useEventListener';
import { useIsomorphicEffect } from '-/hooks/useIsomorphicEffect';
import { UIContext, ColorTheme } from '-/utils/uiContext';

export type UIProviderProps = {
    /**
     * The child elements that can use this context.
     *
     * @required
     */
    children: ReactNode;
    /**
     * The theme to start on, for example one the app saved from an earlier visit. Read on the first render only:
     * `setTheme` from `useUIContext` changes the theme after that.
     *
     * @default default
     */
    defaultTheme?: ColorTheme;
};

/**
 * UIProvider is a React context provider that manages the interface state.
 *
 * That state includes the theme, setTheme, the responsive state and live region messages.
 *
 * This provider should wrap the root of your application so that all components can use this context.
 *
 * @name UIProvider
 * @phase Utility
 */
export function UIProvider({ children, defaultTheme }: UIProviderProps) {
    const [theme, setTheme] = useState<ColorTheme>(defaultTheme ?? 'default');
    // Keep track of device width to determine if we are in mobile, tablet, or desktop mode

    const [deviceWidth, setDeviceWidth] = useDebounceState(() => {
        return typeof window !== 'undefined' ? window.innerWidth : 0;
    }, 250);

    useIsomorphicEffect(() => {
        document.documentElement.dataset.uswdsTheme = theme;
        document.documentElement.style.setProperty(
            '--scrollbar-width',
            `${window.innerWidth - document.documentElement.clientWidth}px`,
        );
    }, [theme]);

    useEventListener('resize', () => setDeviceWidth(window.innerWidth));

    return (
        <UIContext.Provider
            data-ptrn-utility="ui-provider"
            value={{
                theme,
                setTheme,
                isMobile: deviceWidth < 640,
                isTablet: deviceWidth > 640 && deviceWidth < 1024,
                isDesktop: deviceWidth >= 1024,
            }}
        >
            {children}
        </UIContext.Provider>
    );
}
