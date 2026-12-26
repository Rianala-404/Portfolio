import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

test.describe('Accessibilité (axe-core, WCAG 2.2 AA)', () => {
  test('accueil', async ({ page }) => {
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations).toEqual([]);
  });

  test('mentions légales', async ({ page }) => {
    await page.goto('/mentions-legales/');
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations).toEqual([]);
  });

  for (const path of ['/projets/portfolio/', '/projets/flowdesk/']) {
    test(`étude de cas ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  test('page 404', async ({ page }) => {
    await page.goto('/404.html');
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations).toEqual([]);
  });

  test('menu mobile ouvert', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('[data-menu-toggle]').click();
    await expect(page.locator('[data-mobile-menu]')).toHaveAttribute('open', '');
    const results = await new AxeBuilder({ page }).withTags(axeTags).analyze();
    expect(results.violations).toEqual([]);
  });
});
