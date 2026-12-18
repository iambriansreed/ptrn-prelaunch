import { SnackbarManager } from '@ptrn/react/Snackbar/Manager';
import { UIProvider } from '@ptrn/react/UIProvider';
import { Outlet } from 'react-router';
import { ErrorBoundary } from 'components/ErrorBoundary';
import { Footer } from 'components/Footer';
import { Nav } from 'components/Nav';
import { NavContents } from 'components/NavContents';
import { GlobalStateProvider } from 'src/components/GlobalStateProvider';

import 'src/components/root.scss';
import 'src/components/editorial.scss';
import 'src/components/motion.scss';

export function Root() {
    return (
        <UIProvider>
            <GlobalStateProvider>
                <a data-skip-link href="#main-content">
                    Skip to main content
                </a>
                <Nav />
                <main data-main id="main-content" tabIndex={-1}>
                    <ErrorBoundary>
                        <Outlet />
                    </ErrorBoundary>
                    <Footer />
                    <NavContents />
                </main>
                <SnackbarManager defaultTimeout={5000} />
            </GlobalStateProvider>
        </UIProvider>
    );
}
