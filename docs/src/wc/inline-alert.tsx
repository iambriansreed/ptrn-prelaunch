import '@ptrn/web/InlineAlert';
import { InlineAlertProps } from '@ptrn/react/InlineAlert';
import { ComponentType } from 'react';
import { version as webVersion } from '../../../packages/web/package.json';
import { attrs } from 'src/wc/demo-html';
import { WebComponentDemo } from 'src/wc/types';

/** The element as a React component for the demo. */
const PtrnInlineAlert = 'ptrn-inline-alert' as unknown as ComponentType<any>;

/** The React demo state (the props table) rendered as the element. */
function InlineAlertWc({ id, label, owner, variant }: Partial<InlineAlertProps>) {
    return <PtrnInlineAlert id={id} label={label} owner={owner || undefined} variant={variant} />;
}

/** The markup a Web Component user writes for the current demo state. */
function inlineAlertToHtml({ label, owner, variant }: Partial<InlineAlertProps>) {
    return `<ptrn-inline-alert${attrs({ variant, owner, label })}></ptrn-inline-alert>`;
}

const USAGE = `<script type="module" src="https://cdn.jsdelivr.net/npm/@ptrn/web@${webVersion}/dist/cdn/ptrn-web.min.js"></script>

<ptrn-inline-alert variant="informational">Example informational inline alert</ptrn-inline-alert>
<ptrn-inline-alert variant="error">Example error inline alert</ptrn-inline-alert>
<ptrn-inline-alert variant="success">Example success inline alert</ptrn-inline-alert>
<ptrn-inline-alert variant="warning">Example warning inline alert</ptrn-inline-alert>`;

export const inlineAlertWc: WebComponentDemo = {
    tag: 'ptrn-inline-alert',
    usage: USAGE,
    usageDescription:
        'No React needed. Load the elements from the hosted script as shown, or run `npm install @ptrn/web` and import the component you need. Also load the `@ptrn/styles` tokens and a theme on the page so the elements pick up the design tokens. The message is the text inside the element, or its `label` attribute. Give it an `id` when a field points at it with aria-describedby.',
    Wrapper: InlineAlertWc,
    toHtml: (props) => inlineAlertToHtml(props as Partial<InlineAlertProps>),
};
