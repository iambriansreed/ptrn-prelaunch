import { ComponentSpec } from '-/types/meta';

export const spec: ComponentSpec = {
    name: 'ListCollection',
    summary:
        'A list of related items, each a heading with the date, meta, description, tags and thumbnail that help someone pick one.',
    anatomy: [
        { part: 'list', description: 'A ul of items, separated by a rule.' },
        { part: 'heading', description: 'The item title at headingLevel, a link when the item has an href.' },
        { part: 'description', description: 'A sentence or two under the heading. Hidden when condensed.' },
        { part: 'meta', description: 'A list of short facts: the date in a time element, then each meta entry.' },
        { part: 'tags', description: 'A list of Tags under the item. Hidden when condensed.' },
        {
            part: 'thumbnail',
            description: 'An image beside the item; above it on a phone. Hidden when condensed or with calendar dates.',
        },
        { part: 'calendar', description: 'With dateStyle calendar, the month and day in a block, in a time element.' },
    ],
    keyboard: [],
    accessibility: {
        roles: 'A native list of items. Each item’s heading is a real heading, so screen reader users can jump between items. Meta and tags are nested lists named "Details" and "Topics".',
        labels: 'The heading names the item and its link. Dates are time elements with a machine-readable dateTime. Thumbnails take thumbnailAlt, empty by default because they usually decorate.',
        focus: 'Only the heading links take focus, one stop per item.',
    },
    behaviors: [
        {
            id: 'renders-items',
            description: 'Every item renders as a list item with its heading at headingLevel (3 by default).',
        },
        { id: 'links', description: 'An item with an href links its heading; without one the heading is text.' },
        { id: 'dates', description: 'A date renders as a time element with its ISO dateTime, written out in UTC.' },
        {
            id: 'calendar',
            description: 'dateStyle calendar draws the date as a month and day block and drops the thumbnail.',
        },
        { id: 'condensed', description: 'condensed hides descriptions, tags and thumbnails and keeps the meta.' },
        { id: 'passes-attributes', description: 'Other attributes reach the list element, and innerRef receives it.' },
        { id: 'axe-clean', description: 'Every preset passes axe-core.' },
    ],
};
