import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { spec } from '../../react/src/components/Card/spec';
import { mount } from './mount';
import { describeBehaviors } from './spec';

const CONTENT = '<h3 id="card-title">Project report</h3><p>The latest numbers are ready for your review.</p>';

const card = (page: import('@playwright/test').Page) => page.locator('ptrn-card');

test.describe('ptrn-card', () => {
    test('a page style on the element wins over its own', async ({ page }) => {
        await mount(page, `<style>ptrn-card { border-radius: 0; }</style><ptrn-card>${CONTENT}</ptrn-card>`);
        await expect(card(page)).toHaveCSS('border-radius', '0px');
    });

    test('draws a shadow when elevated and a border when outlined', async ({ page }) => {
        await mount(page, `<ptrn-card>${CONTENT}</ptrn-card>`);
        await expect(card(page)).not.toHaveCSS('box-shadow', 'none');
        await expect(card(page)).toHaveCSS('border-top-width', '0px');

        await mount(page, `<ptrn-card variant="outlined">${CONTENT}</ptrn-card>`);
        await expect(card(page)).toHaveCSS('box-shadow', 'none');
        await expect(card(page)).toHaveCSS('border-top-width', '1px');
    });
});

describeBehaviors(spec, {
    'renders-children': async ({ page }) => {
        await mount(page, `<ptrn-card>${CONTENT}</ptrn-card>`);
        await expect(card(page).getByText('Project report')).toBeVisible();
        await expect(card(page).getByText('The latest numbers are ready for your review.')).toBeVisible();
    },
    variants: async ({ page }) => {
        await mount(page, '<ptrn-card>Content</ptrn-card>');
        await expect(card(page)).toHaveAttribute('variant', 'elevated');

        await mount(page, '<ptrn-card variant="outlined">Content</ptrn-card>');
        await expect(card(page)).toHaveAttribute('variant', 'outlined');
    },
    'passes-attributes': async ({ page }) => {
        await mount(
            page,
            `<ptrn-card aria-labelledby="card-title" data-testid="card" role="region" style="width: 400px">${CONTENT}</ptrn-card>`,
        );
        const region = page.getByRole('region', { name: 'Project report' });
        await expect(region).toHaveAttribute('data-testid', 'card');
        expect(await region.evaluate((el) => el.tagName)).toBe('PTRN-CARD');
        expect((await region.boundingBox())!.width).toBe(400);
    },
    'inner-ref': async ({ page }) => {
        // The element is the card: a reference to it is the box with the card's surface.
        await mount(page, '<ptrn-card>Content</ptrn-card>');
        const box = await card(page).evaluate((el) => {
            const style = getComputedStyle(el);
            return { radius: style.borderRadius, display: style.display, overflow: style.overflow };
        });
        expect(box).toEqual({ radius: '8px', display: 'block', overflow: 'hidden' });
    },
    'axe-clean': async ({ page }) => {
        await mount(page, `<ptrn-card aria-labelledby="card-title" role="region">${CONTENT}</ptrn-card>`);
        const results = await new AxeBuilder({ page }).include('ptrn-card').analyze();
        expect(results.violations).toEqual([]);
    },
});
