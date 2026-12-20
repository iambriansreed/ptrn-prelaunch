import { ComponentSpec } from '-/types/meta';

export const spec: ComponentSpec = {
    name: 'Img',
    summary: 'An image that fits its container and always carries alternative text.',
    anatomy: [
        {
            part: 'image',
            description: 'A native img, no wider than its container, keeping its proportions as it shrinks.',
        },
    ],
    keyboard: [],
    accessibility: {
        roles: 'img, from the native element. An empty alt makes it presentational, so assistive technology skips it.',
        labels: 'alt, which is required: what the image shows, or empty for a decorative image.',
        focus: 'Never focusable.',
    },
    behaviors: [
        { id: 'informative', description: 'An alt names the image.' },
        { id: 'decorative', description: 'An empty alt hides the image from assistive technology.' },
        { id: 'native-attributes', description: 'Other img attributes, like width, height and loading, pass through.' },
        { id: 'axe-clean', description: 'Informative and decorative images pass axe-core.' },
    ],
};
