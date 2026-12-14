import { ElementProps } from '-/types/common';

export type ImgProps = {
    /**
     * The web address of the image.
     *
     * @required
     */
    src: string;
    /**
     * The alternative text for the image.
     *
     * @required
     */
    alt: string;
};

/**
 * The Img component is used to display images on the page.
 *
 * @example
 *     import { Img } from '@ptrn/react/Img';
 *
 *     <Img alt="Maya Patel" src="/avatar-01.png" />;
 *
 * @name Img
 * @phase Backlog
 */
export function Img({ alt, ...props }: ElementProps<ImgProps, 'img'>) {
    return <img {...props} alt={alt} data-ptrn="img" />;
}
