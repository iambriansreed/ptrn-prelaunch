import { test, expect } from '@playwright/test';

import { gotoUrl } from './utils';

const REACT_COMMAND = 'npm install @ptrn/react @ptrn/styles @ptrn/icons';
const WEB_COMMAND = 'npm install @ptrn/web @ptrn/styles';

/**
 * The home page says what ptrn is before anything else: the U.S. Web Design System for React and Web Components. Its
 * install box copies the command for the package a visitor picks.
 */
test('the home page names USWDS', async ({ page }) => {
    await gotoUrl(page, '/');

    await expect(page.locator('[data-hero-title]')).toHaveText(
        'The federal design system, as components you can install.',
    );
    await expect(page.getByText('Built on the U.S. Web Design System', { exact: true })).toBeVisible();
    for (const heading of ['Design tokens', 'Icons', 'Accessibility']) {
        await expect(page.locator('[data-uswds-facts]').getByRole('heading', { name: heading })).toBeVisible();
    }
});

// The specimen's theme list sets the site theme, as the header's theme menu does, and keeps light or dark as it was.
test('the specimen theme list switches the theme', async ({ page }) => {
    await gotoUrl(page, '/');

    const forest = page.locator('[data-theme-picker]').getByRole('button', { name: 'Forest' });
    await forest.click();
    await expect(forest).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-uswds-theme', 'forest');
});

// A search can land on any page, so the footer says on every one that ptrn is not a GSA project.
for (const path of ['/', '/get-started', '/button']) {
    test(`${path} says in the footer that ptrn is not affiliated with GSA`, async ({ page }) => {
        await gotoUrl(page, path);

        await expect(
            page
                .locator('[data-footer]')
                .getByText(/not affiliated with or endorsed by the General Services Administration/),
        ).toBeVisible();
    });
}

test('the install box copies the command for the package picked', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await gotoUrl(page, '/');

    const command = page.locator('[data-install-command] code');
    const copy = page.locator('[data-install-command]').getByRole('button');
    await expect(command).toHaveText(REACT_COMMAND);

    await copy.click();
    await expect(copy).toHaveAccessibleName('Copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(REACT_COMMAND);

    await page.locator('[data-install]').getByRole('tab', { name: 'Web Components' }).click();
    await expect(command).toHaveText(WEB_COMMAND);
    await copy.click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(WEB_COMMAND);
});
