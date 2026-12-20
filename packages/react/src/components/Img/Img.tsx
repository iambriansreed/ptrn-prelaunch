import './img.scss';
import { ElementProps } from '-/types/common';

export type ImgProps = {
    /**
     * The web address of the image.
     *
     * @required
     */
    src: string;
    /**
     * The alternative text: what the image shows, for someone who cannot see it. Pass an empty string for an image
     * that only decorates, so assistive technology skips it.
     *
     * @required
     */
    alt: string;
};

/**
 * An image. It never grows wider than its container and keeps its proportions as it shrinks, so a page with images
 * still reflows on a narrow screen. Its alt is required: describe the image, or pass an empty one for a decorative
 * image.
 *
 * @example
 *     import { Img } from '@ptrn/react/Img';
 *
 *     <Img alt="Maya Patel" src="/avatar-01.png" />;
 *
 * @name Img
 * @phase Stable
 * @ptrnOnly
 */
export function Img({ alt, ...props }: ElementProps<ImgProps, 'img'>) {
    return <img {...props} alt={alt} data-ptrn="img" />;
}
