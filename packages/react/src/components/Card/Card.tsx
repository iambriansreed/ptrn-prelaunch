import './card.scss';
import { ReactNode } from 'react';
import { ElementProps, SetRef } from '-/types/common';

export type CardProps = {
    /**
     * The content of the card.
     *
     * @required
     */
    children: ReactNode;
    /**
     * Determines how the card border will appear.
     *
     * @default elevated
     */
    variant?: 'elevated' | 'outlined';
    /** A ref to the card's div element. */
    innerRef?: SetRef<HTMLElement>;
};

/**
 * Cards are often rectangular and contain various content, such as text, images, icons, multimedia, and interactive
 * elements.
 *
 * They are similar in size and shape to playing cards and are intended to encourage users to click or tap to view more
 * details.
 *
 * @example
 *     import { Card } from '@ptrn/react/Card';
 *
 *     <Card variant="elevated" style={{ padding: 'var(--usa-spacing-2)', maxWidth: '100%', width: '400px' }}>
 *         <h3>Project report</h3>
 *         <p>The latest numbers are ready for your review.</p>
 *     </Card>;
 *
 * @name Card
 * @phase Stable
 */
export function Card({ children, variant = 'elevated', innerRef, ...props }: ElementProps<CardProps, 'div'>) {
    return (
        <div {...props} data-ptrn="card" data-variant={variant} ref={innerRef}>
            {children}
        </div>
    );
}
