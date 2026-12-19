import { CardSummaryProps } from '.';
import { ComponentExample, Preset } from '-/utils/demo';

// Presets follow the USWDS summary box demos: key facts as a list, and links that jump to the sections below.
export const presets: Preset<CardSummaryProps>[] = [
    {
        label: 'Key information',
        propState: {
            heading: 'Key information',
            children: (
                <ul>
                    <li>Applications close on March 31.</li>
                    <li>You need a photo ID and proof of address.</li>
                    <li>Most decisions arrive within 30 days.</li>
                </ul>
            ),
        },
    },
    {
        label: 'Next steps',
        designPattern: 'Links to the sections that follow, so the box doubles as a short table of contents.',
        propState: {
            heading: 'What you can do now',
            children: (
                <ul>
                    <li>
                        <a href="#check-eligibility">Check if you qualify</a>
                    </li>
                    <li>
                        <a href="#gather-documents">Gather your documents</a>
                    </li>
                    <li>
                        <a href="#apply">Apply online or in person</a>
                    </li>
                </ul>
            ),
        },
    },
    {
        label: 'Short summary',
        propState: {
            heading: 'In short',
            children: (
                <p>
                    If you moved in the last year, update your address within 10 days so your benefits keep arriving on
                    time.
                </p>
            ),
        },
    },
];

export const CardSummaryExample: ComponentExample<CardSummaryProps> = {
    presets,
    containerStyle: { width: '100%', maxWidth: '560px' },
};
