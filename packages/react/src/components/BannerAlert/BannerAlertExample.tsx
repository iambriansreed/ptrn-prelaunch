import { BannerAlertProps } from '.';
import { AlertVariant } from '-/types/common';
import { ComponentExampleFn } from '-/utils/demo';

/** The header shown when the demo's header is empty; `docs/src/wc/banner-alert.tsx` falls back to the same text. */
const FALLBACK_HEADER = 'New features are available';

/** What each alert in the variants section says, so the message fits its color. */
const VARIANT_CONTENT: Record<AlertVariant, Pick<BannerAlertProps, 'body' | 'header'>> = {
    informational: { header: 'New features are available', body: 'See what changed in the latest update.' },
    success: { header: 'Your changes were saved', body: 'Everyone on the project can see them now.' },
    warning: { header: 'Your session ends soon', body: 'Save your work so you do not lose any changes.' },
    error: { header: 'We could not save your changes', body: 'Check your connection and try again.' },
};

export const BannerAlertExample: ComponentExampleFn<BannerAlertProps> = ({ action }) => ({
    render: ({ props, variant, Component }) => {
        const content =
            variant && variant.name === 'variant' ? VARIANT_CONTENT[variant.value as AlertVariant] : undefined;
        return <Component {...props} header={props.header || FALLBACK_HEADER} {...content} />;
    },
    presets: [
        {
            label: 'With call to action',
            propState: {
                header: 'Your trial ends in 3 days',
                body: 'Choose a plan to keep your projects and settings.',
                callToAction: {
                    label: 'Choose a plan',
                    onClick: () => action('Call to action clicked'),
                },
            },
        },
        {
            label: 'Without close button',
            propState: {
                header: 'Scheduled maintenance',
                body: 'Some features will be unavailable on Jan 24, 2026, from 1:00 to 3:00 in the morning.',
                onClose: undefined,
            },
        },
    ],
});
