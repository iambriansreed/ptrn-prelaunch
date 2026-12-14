import { test, expect } from '@playwright/test';
import { COLOR_THEMES } from '@ptrn/react/utils/uiContext';

import { AccessibilityReport } from '../src/utils/accessibilityReport';
import { components, componentsWithDemo, gotoUrl } from './utils';

/**
 * A component page's header names the component's phase and, when the accessibility suite checks the component
 * (axe-core on its main example in every theme), a "WCAG passed" tag beside it. The tag opens the evidence: the checks
 * the suite recorded, served at `accessibility/<slug>.json`. These tests serve that file themselves, so they do not
 * depend on an accessibility run having happened on this machine.
 */
const tested = componentsWithDemo.find((component) => component.name === 'Button');
const untested = components.find((component) => component.name === 'Portal');

const REPORT: AccessibilityReport = {
    component: 'Button',
    axeVersion: '4.10.2',
    date: '2026-12-01T12:00:00.000Z',
    commit: 'abcdef1234567890',
    themes: [...COLOR_THEMES],
    checks: [
        {
            id: 'color-contrast',
            help: 'Elements must meet minimum color contrast ratio thresholds',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.10/color-contrast',
            criteria: ['1.4.3'],
            level: 'AA',
            passed: [...COLOR_THEMES.filter((theme) => theme !== 'clay')],
            review: ['clay'],
        },
        {
            id: 'button-name',
            help: 'Buttons must have discernible text',
            helpUrl: 'https://dequeuniversity.com/rules/axe/4.10/button-name',
            criteria: ['4.1.2'],
            level: 'A',
            passed: [...COLOR_THEMES],
            review: [],
        },
    ],
};

test('a component the accessibility suite checks has the tag beside its phase', async ({ page }) => {
    expect(tested, 'Button is in the accessibility suite').toBeDefined();
    await gotoUrl(page, `/${tested!.slug}`);

    await expect(page.locator('[data-component-header] [data-ptrn="tag"]')).toHaveText(['Stable', 'WCAG passed']);
    await expect(page.locator('[data-main-example]').getByRole('tab', { name: 'Accessibility' })).toHaveCount(0);
});

test('the tag opens the checks the component passed', async ({ page }) => {
    await page.route(`**/accessibility/${tested!.slug}.json`, (route) => route.fulfill({ json: REPORT }));
    await gotoUrl(page, `/${tested!.slug}`);

    await page.getByRole('button', { name: 'WCAG passed' }).click();
    const dialog = page.getByRole('dialog', { name: 'Button accessibility tests' });

    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(
        `passed every automated check that axe-core 4.10.2 ran on it, with no violations, in all ${COLOR_THEMES.length} themes.`,
    );
    await expect(dialog.getByRole('link', { name: 'abcdef1' })).toHaveAttribute(
        'href',
        'https://github.com/iambriansreed/ptrn/commit/abcdef1234567890',
    );

    await expect(dialog.getByRole('heading', { name: 'Checks passed (2)' })).toBeVisible();
    await expect(dialog.getByRole('row', { name: /Buttons must have discernible text/ })).toContainText(
        `4.1.2, level A`,
    );
    await expect(dialog.getByRole('row', { name: /Buttons must have discernible text/ })).toContainText(
        `All ${COLOR_THEMES.length}`,
    );
    // A check axe-core could not decide in one theme is listed for a person, naming that theme.
    await expect(dialog.getByRole('heading', { name: 'Left for a person to check (1)' })).toBeVisible();
    await expect(dialog.getByRole('row', { name: /color contrast/ }).last()).toContainText('Clay');

    const rule = dialog.getByRole('link', { name: 'Buttons must have discernible text' });
    await expect(rule).toHaveAttribute('target', '_blank');
});

test('without results, the tag says the build has none', async ({ page }) => {
    await page.route(`**/accessibility/${tested!.slug}.json`, (route) =>
        route.fulfill({ status: 404, contentType: 'text/html', body: '<!doctype html><title>Not found</title>' }),
    );
    await gotoUrl(page, `/${tested!.slug}`);

    await page.getByRole('button', { name: 'WCAG passed' }).click();

    await expect(page.getByRole('dialog')).toContainText('This build of the site has no test results.');
});

test('a component the accessibility suite does not check has no tag', async ({ page }) => {
    expect(untested, 'Portal is documented').toBeDefined();
    expect(componentsWithDemo, 'Portal has no demo to check').not.toContain(untested);
    await gotoUrl(page, `/${untested!.slug}`);

    await expect(page.locator('[data-component-header] [data-ptrn="tag"]')).toHaveText(['Utility']);
    await expect(page.locator('[data-accessibility-tested]')).toHaveCount(0);
});
