import { Button } from '@ptrn/react/Button/Button';
import { Link } from '@ptrn/react/Link/Link';
import { Txt } from '@ptrn/react/Txt';
import { useFloating } from '@ptrn/react/hooks/useFloating';
import { useOutsideClick } from '@ptrn/react/hooks/useOutsideClick';
import { useEffect, useId, useRef, useState } from 'react';
import { PtrnMonogram } from 'src/utils/ptrnMonogram';
import { PTRN_ORIGINAL, PTRN_ORIGINAL_LABEL, provenance } from 'src/utils/ptrnOnly';

/** The popover's widest size, and the page's narrowest gutter (`--usa-spacing-2`), in pixels. */
const POPOVER_WIDTH = 300;
const GUTTER = 16;

/** How long the popover waits after the pointer leaves, so it can cross the gap from the mark into the popover. */
const CLOSE_DELAY_MS = 150;

type PopoverLayout = { placement: 'bottom-end' | 'bottom-start'; maxWidth: number };

/**
 * Where the popover opens and how wide it may be, so it stays on screen. The floating position flips but does not
 * shift, so on a phone, where the header row wraps under the title, a 300px popover under the mark would hang off the
 * left edge. It opens toward the side with more room and narrows to fit that room.
 */
function popoverLayout(mark: DOMRect): PopoverLayout {
    const before = mark.right - GUTTER;
    const after = window.innerWidth - GUTTER - mark.left;
    return {
        placement: before >= after ? 'bottom-end' : 'bottom-start',
        maxWidth: Math.min(POPOVER_WIDTH, Math.max(before, after)),
    };
}

/**
 * The maker's mark at the end of a ptrn-only component's header row: the ptrn monogram, a quiet icon button like the
 * GitHub one at the start of the row and not a tag, so it never reads as a status. GitHub's mark says where the code
 * lives; ptrn's says whose component it is.
 *
 * One popover says where the component comes from and, where USWDS has something close, links to it. It opens on hover
 * and on keyboard focus, and stays open while the pointer is over the mark or the popover (WCAG 1.4.13), so the link
 * can be reached. A tap or click pins it open, since touch has no hover; a tap outside or Escape closes it. It is not
 * ptrn's Popover, which opens only on click and moves focus into itself, and the mark has no tooltip of its own,
 * which would repeat the popover's heading on top of it.
 */
export function PtrnOnlyMark({ name }: { name: string }) {
    const { text, closest } = provenance(name);
    const id = useId();
    const [wrap, setWrap] = useState<HTMLSpanElement | null>(null);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [pinned, setPinned] = useState(false);
    // Escape hides the popover even while the pointer or focus that opened it stays put, until it moves on.
    const [dismissed, setDismissed] = useState(false);
    const [layout, setLayout] = useState<PopoverLayout>({ placement: 'bottom-end', maxWidth: POPOVER_WIDTH });
    const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

    const open = !dismissed && (hovered || focused || pinned);
    const { elements, floatingStyles } = useFloating({
        placement: layout.placement,
        strategy: 'fixed',
        offsetOptions: 8,
        hide: !open,
    });

    const place = () => {
        const mark = elements.reference?.getBoundingClientRect();
        if (mark) setLayout(popoverLayout(mark));
    };

    useOutsideClick({ elements: [wrap], callback: () => setPinned(false), disabled: !pinned });

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;
            setPinned(false);
            setDismissed(true);
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [open]);

    useEffect(() => () => clearTimeout(closeTimer.current), []);

    return (
        // The popover is a child of this wrapper (positioned fixed, not portaled), so moving the pointer into it is not
        // leaving the wrapper, and Tab goes from the mark straight to the popover's link.
        <span
            data-ptrn-only-mark-wrap
            onBlur={(event) => {
                if (event.currentTarget.contains(event.relatedTarget)) return;
                setFocused(false);
                setDismissed(false);
            }}
            onFocus={(event) => {
                // Keyboard focus opens it; the focus a click or a tap gives the button does not, the click decides.
                if (!event.target.matches(':focus-visible')) return;
                place();
                setFocused(true);
            }}
            onPointerEnter={(event) => {
                if (event.pointerType === 'touch') return;
                clearTimeout(closeTimer.current);
                if (!open) place();
                setHovered(true);
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === 'touch') return;
                closeTimer.current = setTimeout(() => {
                    setHovered(false);
                    setDismissed(false);
                }, CLOSE_DELAY_MS);
            }}
            ref={setWrap}
        >
            <Button
                aria-controls={open ? id : undefined}
                aria-expanded={open}
                aria-label={PTRN_ORIGINAL_LABEL}
                data-ptrn-only-mark="header"
                icon={<PtrnMonogram />}
                iconOnly
                innerRef={elements.setReference}
                // An empty label with an aria-label keeps the Button from adding its own tooltip.
                label=""
                onClick={() => {
                    if (!pinned) place();
                    setDismissed(false);
                    setPinned(!pinned);
                }}
                size="small"
                variant="tertiary"
            />
            {open && (
                <div
                    data-ptrn-only-popover
                    id={id}
                    ref={elements.setFloating}
                    style={{ ...floatingStyles, maxWidth: layout.maxWidth }}
                >
                    <Txt as="p" variant="heading-h6">
                        A {PTRN_ORIGINAL}
                    </Txt>
                    <Txt as="p" variant="body-small">
                        {text}
                    </Txt>
                    {closest && (
                        <Link
                            href={closest.url}
                            label={`See ${closest.name} in USWDS`}
                            rel="noopener noreferrer"
                            target="_blank"
                            trailingIcon="external"
                        />
                    )}
                </div>
            )}
        </span>
    );
}
