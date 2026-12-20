import { ImgProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

export const presets: Preset<ImgProps>[] = [
    { label: 'Informative', propState: { alt: 'Maya Patel', src: '/avatar-01.png' } },
    { label: 'Decorative', propState: { alt: '', src: '/avatar-02.png' } },
];

export const ImgExample: ComponentExample<ImgProps> = {
    defaultState: presets[0].propState,
    presets,
    variants: false,
};
