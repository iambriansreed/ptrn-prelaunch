import { pascalCaseToTitleCase } from 'src/utils/strings';

/**
 * Where a ptrn-only component comes from (its `@ptrnOnly` JSDoc): ptrn has it and USWDS does not. Said once here so the
 * component page's mark, its popover, the index mark and the index key agree.
 */
export const USWDS_VERSION = '3.14.0';

/** The mark's short name: the index mark's tooltip and accessible name, and the popover's header. */
export const PTRN_ORIGINAL = 'ptrn original';

/** The header mark's accessible name and tooltip, which add what the short name leaves to the key. */
export const PTRN_ORIGINAL_LABEL = `A ${PTRN_ORIGINAL}, not in USWDS`;

/**
 * The USWDS component a team would reach for instead, where one does the same job closely enough to name. A component
 * missing here has nothing close in USWDS. The pairings are a judgment call, so the popover offers them as the closest
 * match, not an equivalent.
 */
const CLOSEST_IN_USWDS: Record<string, { name: string; path: string }> = {
    Badge: { name: 'Tag', path: 'tag' },
    Calendar: { name: 'Date picker', path: 'date-picker' },
    Fab: { name: 'Button', path: 'button' },
    InputNumber: { name: 'Text input', path: 'text-input' },
    InputNumberField: { name: 'Text input', path: 'text-input' },
    OTPInput: { name: 'Text input', path: 'text-input' },
    OTPInputField: { name: 'Text input', path: 'text-input' },
    Password: { name: 'Text input', path: 'text-input' },
    PasswordField: { name: 'Text input', path: 'text-input' },
    Popover: { name: 'Tooltip', path: 'tooltip' },
    Rating: { name: 'Radio buttons', path: 'radio-buttons' },
    Snackbar: { name: 'Alert', path: 'alert' },
    Switch: { name: 'Checkbox', path: 'checkbox' },
    SwitchOption: { name: 'Checkbox', path: 'checkbox' },
};

export type Provenance = {
    /** What the popover says: whose component it is, that USWDS has none, and what that means for a team using USWDS. */
    text: string;
    /** The closest USWDS component and its page on the USWDS site, where one is close enough to name. */
    closest?: { name: string; url: string };
};

export function provenance(componentName: string): Provenance {
    const title = pascalCaseToTitleCase(componentName);
    const closest = CLOSEST_IN_USWDS[componentName];
    const text = `${title} is ptrn's own. USWDS ${USWDS_VERSION} has no equivalent, so there is no USWDS guidance or code behind it.`;

    if (!closest) return { text };
    return {
        text: `${text} The closest USWDS component is ${closest.name}.`,
        closest: { name: closest.name, url: `https://designsystem.digital.gov/components/${closest.path}/` },
    };
}
