import { SvgMenu } from '@ptrn/icons/Menu';
import { SvgSearch } from '@ptrn/icons/Search';
import { Button } from '@ptrn/react/Button';
import { Dialog } from '@ptrn/react/Dialog';
import { Link } from '@ptrn/react/Link/Link';
import { Select } from '@ptrn/react/Select';
import { useUIContext } from '@ptrn/react/hooks/useUIContext';
import { LIGHT_THEMES, LightTheme, isDarkTheme, lightThemeOf, withDarkMode } from '@ptrn/react/utils/uiContext';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { NavSide } from 'components/NavSide';
import { SearchModal } from 'components/SearchModal';
import { ThemeModeIcon } from 'components/ThemeModeIcon';
import { MODE, UI_HASH, BUILD } from 'src/meta';
import { useGlobalState } from 'src/utils/globalState';
import useHotkeys from 'src/utils/useHotkeys';
import { useRouteMeta } from 'src/utils/useRouteMeta';

/** The theme menu's names for the light themes. The dark mode button picks each one's dark version. */
const THEME_LABELS: Record<LightTheme, string> = {
    default: 'Default',
    'project-theme': 'Project',
    forest: 'Forest',
    lagoon: 'Lagoon',
    plum: 'Plum',
    berry: 'Berry',
    clay: 'Clay',
};

/** How long a heading stays marked after an in-page jump lands on it; the mark's fade in motion.scss ends before this. */
const ARRIVED_MS = 2300;

export function Nav() {
    const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
    const [navModalOpen, setNavModalOpen] = useState<boolean>(false);
    const { theme, setTheme } = useGlobalState();

    const { isDesktop } = useUIContext();

    useHotkeys('meta+k', () => setSearchModalOpen(true));

    const location = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'instant',
        });
    }, [location.pathname]);

    // The page the last hash jump happened on. A jump within that page glides and marks the heading it lands on
    // (motion.scss); arriving from another page, or loading with a hash, goes straight there.
    const hashPath = useRef<string | null>(null);

    useEffect(() => {
        const samePage = hashPath.current === location.pathname;
        hashPath.current = location.pathname;

        // By id rather than as a selector: heading ids can start with a digit, which a selector cannot.
        const element = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (!element) return;

        const glide = samePage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: element.getBoundingClientRect()?.top + window.scrollY - 100,
            behavior: glide ? 'smooth' : 'instant',
        });

        if (!samePage) return;
        element.dataset.navArrived = 'true';
        const arrived = window.setTimeout(() => delete element.dataset.navArrived, ARRIVED_MS);
        return () => {
            window.clearTimeout(arrived);
            delete element.dataset.navArrived;
        };
    }, [location.hash, location.pathname]);

    const routeMeta = useRouteMeta();

    // Which build this is, next to the site name: a local checkout, the dev server or a test build. Production shows none.
    const stage = BUILD === 'local' ? 'LOCAL' : { development: 'DEV', test: 'TEST', production: '' }[MODE];
    const build = stage && `${stage}${UI_HASH ? ` (${UI_HASH})` : ''}`;

    const hideSideNav = useMemo(() => !isDesktop || routeMeta?.hideSideNav, [routeMeta?.hideSideNav, isDesktop]);

    return (
        <>
            <div data-body-width data-navbar>
                <span data-backdrop />
                <div data-header>
                    {hideSideNav && (
                        <Button
                            icon={<SvgMenu />}
                            iconOnly
                            label="Menu"
                            onClick={() => setNavModalOpen(true)}
                            size="large"
                            style={{ padding: 0 }}
                            variant="tertiary"
                        />
                    )}
                    <div data-identity>
                        <h1 data-brand>
                            <Link data-name href="/" label="ptrn" variant="subtle" />
                        </h1>
                    </div>
                    {build && <span data-build>{build}</span>}
                </div>
                <div data-navbar-right="">
                    <Select
                        aria-label="Theme"
                        data-theme-menu
                        name="theme"
                        onChange={(next) => {
                            if (next) setTheme(withDarkMode(next as LightTheme, isDarkTheme(theme)));
                        }}
                        options={LIGHT_THEMES.map((name) => ({ label: THEME_LABELS[name], value: name }))}
                        size="medium"
                        value={lightThemeOf(theme)}
                    />
                    <Button
                        icon={<ThemeModeIcon dark={isDarkTheme(theme)} />}
                        iconOnly
                        label={`Switch to ${isDarkTheme(theme) ? 'light' : 'dark'} mode`}
                        onClick={() => setTheme(withDarkMode(theme, !isDarkTheme(theme)))}
                        variant="secondary"
                    />
                    <Button
                        data-search-button={true}
                        label="Search... ⌘K"
                        onClick={(event) => {
                            (event.target as HTMLInputElement).blur();
                            setSearchModalOpen(true);
                        }}
                        variant="secondary"
                    >
                        <SvgSearch />
                        <span data-search-text>Search... ⌘K</span>
                    </Button>
                    <SearchModal onClose={() => setSearchModalOpen(false)} open={searchModalOpen} />
                </div>
            </div>
            {hideSideNav ? (
                <Dialog
                    aria-label="Navigation"
                    onClose={() => setNavModalOpen(false)}
                    open={navModalOpen}
                    placement="left"
                >
                    <NavSide />
                </Dialog>
            ) : (
                <NavSide />
            )}
        </>
    );
}
