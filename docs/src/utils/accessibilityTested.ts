/**
 * Whether the accessibility suite (`tests/intensive/components-accessibility.spec.ts`) checks a component: axe-core on
 * its page's main example in every theme. That is every component with a usage example and at least one prop to drive
 * the demo with; utilities such as Portal or StylesProvider have no demo to check.
 *
 * The suite blocks continuous integration, and the docs deploy waits for it, so every component this names has passed
 * in every theme on the published site. Its page shows a "WCAG passed" tag beside its phase, which opens what the suite
 * recorded (`components/AccessibilityTag.tsx`). The suite and the page both ask this function, so the tag cannot claim
 * a check the suite does not run.
 */
export function isAccessibilityTested(
    component: { name: string; usage?: unknown },
    types: readonly { name: string; properties?: readonly unknown[] | null }[],
): boolean {
    const props = types.find((type) => type.name === `${component.name}Props`);
    return !!component.usage && !!props?.properties?.length;
}
