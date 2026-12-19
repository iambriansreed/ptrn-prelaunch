import '@ptrn/web/ListCollection';
import { ListCollectionItem, ListCollectionProps } from '@ptrn/react/ListCollection';
import { ComponentType } from 'react';
import { version as webVersion } from '../../../packages/web/package.json';
import { attrs, flag } from 'src/wc/demo-html';
import { WebComponentDemo } from 'src/wc/types';

/** The element and its items as React components for the demo. */
const PtrnListCollection = 'ptrn-list-collection' as unknown as ComponentType<any>;
const PtrnListCollectionItem = 'ptrn-list-collection-item' as unknown as ComponentType<any>;

const collectionAttributes = ({ condensed, dateStyle, headingLevel }: Partial<ListCollectionProps>) => ({
    condensed: !!condensed,
    'date-style': dateStyle && dateStyle !== 'text' ? dateStyle : undefined,
    'heading-level': headingLevel && headingLevel !== 3 ? headingLevel : undefined,
});

const itemAttributes = (item: ListCollectionItem) => ({
    heading: item.heading,
    href: item.href,
    description: item.description,
    date: item.date,
    meta: item.meta?.join('|'),
    tags: item.tags?.join('|'),
    'thumbnail-src': item.thumbnailSrc,
    'thumbnail-alt': item.thumbnailAlt || undefined,
});

/** The React demo state rendered as the element: items become item elements. */
function ListCollectionWc({ items = [], ...props }: Partial<ListCollectionProps>) {
    const attributes = collectionAttributes(props);
    return (
        <PtrnListCollection {...attributes} condensed={flag(attributes.condensed)}>
            {items.map((item, index) => (
                <PtrnListCollectionItem key={index} {...itemAttributes(item)} />
            ))}
        </PtrnListCollection>
    );
}

/** The markup a Web Component user writes for the current demo state. */
function listCollectionToHtml(props: Record<string, unknown>) {
    const { items = [], ...rest } = props as Partial<ListCollectionProps>;
    const inner = items
        .map((item) => `    <ptrn-list-collection-item${attrs(itemAttributes(item))}></ptrn-list-collection-item>`)
        .join('\n');
    return `<ptrn-list-collection${attrs(collectionAttributes(rest))}>\n${inner}\n</ptrn-list-collection>`;
}

const USAGE = `<script type="module" src="https://cdn.jsdelivr.net/npm/@ptrn/web@${webVersion}/dist/cdn/ptrn-web.min.js"></script>

<ptrn-list-collection>
    <ptrn-list-collection-item
        heading="New office hours start in January"
        href="#office-hours"
        description="Field offices will open at 8am on weekdays."
        date="2026-12-02"
        meta="By Office of Public Affairs"
        tags="Announcement"
    ></ptrn-list-collection-item>
</ptrn-list-collection>`;

export const listCollectionWc: WebComponentDemo = {
    tag: 'ptrn-list-collection',
    usage: USAGE,
    usageDescription:
        'No React needed. Load the elements from the hosted script as shown, or run `npm install @ptrn/web` and import the component you need. Also load the `@ptrn/styles` tokens and a theme on the page so the elements pick up the design tokens. Each item is a `ptrn-list-collection-item`; `meta` and `tags` take several values separated by `|`, because the values can hold commas.',
    Wrapper: ListCollectionWc,
    toHtml: listCollectionToHtml,
};
