import { jest } from '@jest/globals';
import userEvent from '@testing-library/user-event';
import { useEffect, useState } from 'react';
import { Modal, ModalProps } from './Modal';
import { spec } from './spec';
import { SkeletonText } from '-/components/SkeletonText';
import { hasNoBasicA11yIssues } from '-/rtl/hasNoBasicA11yIssues';
import { withLayout } from '-/rtl/layout';
import { describeBehaviors } from '-/rtl/spec';
import { render, screen, waitFor } from '-/rtl/util';

const base: ModalProps = {
    header: 'Example header',
    description: 'Example description',
    onClose: () => {},
    open: true,
    children: 'Example Modal',
};

describe('Modal (RTL)', () => {
    it('renders', () => {
        render(<Modal {...base} disableFocusTrap />);

        expect(screen.getByText('Example Modal')).toBeInTheDocument();
    });

    // The modal pinned its height in script, measured from the dialog box when it opened and again only when the window
    // resized. Results that replaced a loading placeholder after it opened were cut off at the placeholder's height.
    it('is not held to the height it opened at when its content grows', async () => {
        const RESULTS = 'Loaded results that are longer than the one-line placeholder they replace.';
        function Results() {
            const [results, setResults] = useState<string>();
            useEffect(() => {
                const timer = setTimeout(() => setResults(RESULTS), 50);
                return () => clearTimeout(timer);
            }, []);
            return <SkeletonText lines={1}>{results && <p>{results}</p>}</SkeletonText>;
        }
        // jsdom has no layout, so every element reports the height the box has around the placeholder.
        const clientHeight = jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(120);

        try {
            render(
                <Modal {...base} disableFocusTrap>
                    <Results />
                </Modal>,
            );

            expect(await screen.findByText(RESULTS)).toBeInTheDocument();
            await new Promise((resolve) => requestAnimationFrame(resolve));

            const modal = document.querySelector<HTMLElement>('[data-ptrn="modal"]')!;
            expect(modal.querySelector('[data-modal-main]')).toHaveTextContent(RESULTS);
            // CSS sizes the modal to its content, up to the box's max-height, so no measured height may hold it.
            expect(modal.style.height).toBe('');
        } finally {
            clientHeight.mockRestore();
        }
    });
});

describeBehaviors(spec, {
    'closed-by-default': () => {
        render(<Modal {...base} open={undefined} />);

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    },
    'header-and-description': () => {
        render(<Modal {...base} disableFocusTrap />);

        const dialog = screen.getByRole('dialog', { name: 'Example header' });
        expect(dialog).toHaveAttribute('aria-description', 'Example description');
        expect(dialog).toHaveAttribute('aria-modal', 'true');
        expect(screen.getByText('Example header')).toBeVisible();
    },
    'close-button': async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<Modal {...base} disableFocusTrap onClose={onClose} />);

        await user.click(screen.getByRole('button', { name: 'close' }));
        expect(onClose).toHaveBeenCalledTimes(1);
    },
    'call-to-action': async () => {
        const user = userEvent.setup();
        const onClick = jest.fn();
        render(<Modal {...base} callToAction={{ label: 'Confirm', onClick }} disableFocusTrap />);

        await user.click(screen.getByRole('button', { name: 'Confirm' }));
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(document.querySelector('[data-modal-footer]')).toContainElement(
            screen.getByRole('button', { name: 'Confirm' }),
        );
    },
    'cancel-button': async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        const { rerender } = render(
            <Modal
                {...base}
                callToAction={{ label: 'Confirm', onClick: () => {} }}
                cancelButton
                disableFocusTrap
                onClose={onClose}
            />,
        );

        await user.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(onClose).toHaveBeenCalledTimes(1);

        rerender(
            <Modal
                {...base}
                callToAction={{ label: 'Confirm', onClick: () => {} }}
                cancelButton="Not now"
                disableFocusTrap
                onClose={onClose}
            />,
        );
        expect(screen.getByRole('button', { name: 'Not now' })).toBeInTheDocument();
    },
    'no-footer': () => {
        render(<Modal {...base} cancelButton disableFocusTrap />);

        expect(document.querySelector('[data-modal-footer]')).toBeNull();
        expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
    },
    'escape-closes': async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<Modal {...base} disableFocusTrap onClose={onClose} />);

        await user.keyboard('{Escape}');
        expect(onClose).toHaveBeenCalledTimes(1);
    },
    'focus-moves-in': async () => {
        const restore = withLayout();
        try {
            const { unmount } = render(<Modal {...base} callToAction={{ label: 'Confirm', onClick: () => {} }} />);
            await waitFor(() => expect(screen.getByRole('button', { name: 'Confirm' })).toHaveFocus());
            unmount();

            // The close button is the only control, so the modal itself takes focus.
            render(<Modal {...base} />);
            await waitFor(() => expect(screen.getByRole('dialog')).toHaveFocus());
        } finally {
            restore();
        }
    },
    'axe-clean': hasNoBasicA11yIssues(
        <Modal {...base} callToAction={{ label: 'Confirm', onClick: () => {} }} cancelButton disableFocusTrap />,
    ),
});
