/* eslint-disable react-hooks/exhaustive-deps */
import { StylesProvider } from '@ptrn/react/StylesProvider';
import { useUIContext } from '@ptrn/react/hooks/useUIContext';
import { COLOR_THEMES, isDarkTheme } from '@ptrn/react/utils/uiContext';
import { PropsWithChildren, useMemo, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import store from 'store';
import { BUILD, VERSION } from 'src/meta';
import { GlobalState, globalStateContext, globalStateDefault } from 'src/utils/globalState';
import { useStoreState } from 'src/utils/useStoreState';

declare global {
    interface Window {
        gtag?: (...args: any[]) => void;
    }
}

export function GlobalStateProvider({ children }: PropsWithChildren) {
    const [globalState, setState] = useStoreState<GlobalState>(`ptrn-global-${VERSION}.${BUILD}`, globalStateDefault);

    const { theme, setTheme } = useUIContext();

    const location = useLocation();

    useEffect(() => {
        if (window.gtag) {
            window.gtag('event', 'page_view', {
                page_path: location.pathname + location.search,
                page_title: document.title,
            });
        }
    }, [location]);

    // A ?theme= in the address wins over the stored theme. It is read once, before any effect runs: the effect below
    // rewrites the address, and React runs effects twice in development.
    const [addressTheme] = useState(() =>
        COLOR_THEMES.find((name) => name === new URLSearchParams(globalThis.location.search).get('theme')),
    );

    useEffect(() => {
        const nextTheme = addressTheme ?? globalState.theme;
        if (nextTheme && COLOR_THEMES.includes(nextTheme)) setTheme(nextTheme);
    }, []);

    const { showTouchTarget } = globalState;

    useEffect(() => {
        document.querySelectorAll('link[data-syntax-theme]').forEach((link) => link.setAttribute('disabled', 'true'));
        document
            .querySelector(`link[data-syntax-theme="${isDarkTheme(theme) ? 'dark' : 'light'}"]`)
            ?.removeAttribute('disabled');

        if (theme !== globalState.theme) setState((prev) => ({ ...prev, theme }));

        // A ?theme= in the address follows the theme menu, or a reload would bring the old theme back.
        const url = new URL(globalThis.location.href);
        if (url.searchParams.has('theme') && url.searchParams.get('theme') !== theme) {
            url.searchParams.set('theme', theme);
            globalThis.history.replaceState(globalThis.history.state, '', url);
        }
    }, [theme]);

    return (
        <>
            <StylesProvider />
            <globalStateContext.Provider
                value={useMemo(
                    () => ({
                        theme,
                        showTouchTarget,
                        setTheme,
                        setShowTouchTarget: (show: boolean) => setState((prev) => ({ ...prev, showTouchTarget: show })),
                        resetGlobalState: () => {
                            store.clearAll();
                            setState(globalStateDefault);
                        },
                    }),
                    [showTouchTarget, theme],
                )}
            >
                {children}
            </globalStateContext.Provider>
        </>
    );
}
