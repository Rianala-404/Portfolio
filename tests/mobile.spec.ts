import { expect, test } from '@playwright/test';

test.describe('Mobile', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('menu : ouverture, focus sur « fermer », Échap, puis navigation', async ({ page }) => {
    await page.goto('/');

    const toggle = page.locator('[data-menu-toggle]');
    const dialog = page.locator('[data-mobile-menu]');

    await expect(toggle).toBeVisible();
    await expect(dialog).not.toHaveAttribute('open', '');
    await expect(page.locator('.site-nav')).toBeHidden();

    await toggle.click();
    await expect(dialog).toHaveAttribute('open', '');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-menu-close]')).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(dialog).not.toHaveAttribute('open', '');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    await toggle.click();
    await dialog.locator('a[href="/#faq"]').click();
    await expect(dialog).not.toHaveAttribute('open', '');
    await expect(page).toHaveURL(/#faq$/);

    await page.waitForFunction(
      () => {
        const top = document.querySelector('#faq')?.getBoundingClientRect().top ?? 0;
        return Math.abs(top - 88) < 6;
      },
      undefined,
      { timeout: 5_000 },
    );
  });

  test('menu : le CTA contact ferme le menu et mène à la section', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-menu-toggle]').click();
    const dialog = page.locator('[data-mobile-menu]');
    await expect(dialog).toHaveAttribute('open', '');

    await dialog.locator('.mobile-menu__cta').click();
    await expect(dialog).not.toHaveAttribute('open', '');
    await expect(page).toHaveURL(/#contact$/);

    await page.waitForFunction(
      () => {
        const top = document.querySelector('#contact')?.getBoundingClientRect().top ?? 0;
        return Math.abs(top - 88) < 6;
      },
      undefined,
      { timeout: 5_000 },
    );
  });

  test('terminal compact visible et pas de débordement à 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/');
    await expect(page.locator('.terminal__art--compact')).toBeVisible();
    await expect(page.locator('.terminal__art--full')).toBeHidden();
    await expect(page.locator('.terminal__art--compact')).toContainText(
      'rianala — développeur informatique',
    );

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
  });
});
