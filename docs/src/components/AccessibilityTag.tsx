import { Modal } from '@ptrn/react/Modal';
import { Tag } from '@ptrn/react/Tag/Tag';
import { useState } from 'react';
import { AccessibilityEvidence } from 'components/AccessibilityEvidence';
import { AccessibilityReport, loadAccessibilityReport } from 'src/utils/accessibilityReport';

/**
 * The tag a component page shows beside its phase when the accessibility suite checks the component. Pressing it opens
 * the evidence: every check axe-core ran on the main example, the success criteria each one tests, and the themes it
 * passed in, from the test run that deployed the site (see `.scripts/accessibility-report.ts`).
 */
export function AccessibilityTag({ name, slug }: { name: string; slug: string }) {
    const [open, setOpen] = useState(false);
    // Loaded before the dialog opens: Modal sizes itself to its content when it opens, so content that arrived later
    // would be cut off.
    const [report, setReport] = useState<AccessibilityReport | null | undefined>(undefined);

    const show = async () => {
        if (report === undefined) setReport(await loadAccessibilityReport(slug));
        setOpen(true);
    };

    return (
        <>
            <button aria-haspopup="dialog" data-accessibility-tested onClick={show} type="button">
                <Tag color="primary" label="WCAG passed" />
            </button>
            <Modal
                description={`The automated accessibility checks ${name} passed.`}
                header={`${name} accessibility tests`}
                onClose={() => setOpen(false)}
                open={open}
            >
                <AccessibilityEvidence name={name} report={report ?? null} />
            </Modal>
        </>
    );
}
