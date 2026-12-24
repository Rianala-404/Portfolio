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

    const menuFontSize = await page
      .locator('.mobile-menu__list a')
      .first()
      .evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize));
    expect(menuFontSize).toBeLessThanOrEqual(26);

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

  test('terminal complet, lisible et sans débordement à 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto('/');

    const terminal = page.locator('[data-terminal-full]');
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('rianala — développeur informatique');
    await expect(terminal).toContainText('cat mission.txt');
    await expect(terminal).toContainText('des outils fiables, clairs et bien faits');
    await expect(page.locator('.terminal__art--compact')).toHaveCount(0);

    const fit = await page.evaluate(() => {
      const box = document.querySelector('.terminal')?.getBoundingClientRect();
      const pre = document.querySelector('[data-terminal-full]')?.getBoundingClientRect();
      return {
        terminalLeft: box?.left ?? 0,
        terminalRight: box?.right ?? 0,
        preLeft: pre?.left ?? 0,
        preRight: pre?.right ?? 0,
        preWidth: pre?.width ?? 0,
        preHeight: pre?.height ?? 0,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      };
    });
    expect(fit.preLeft).toBeGreaterThanOrEqual(fit.terminalLeft - 0.5);
    expect(fit.preRight).toBeLessThanOrEqual(fit.terminalRight + 0.5);
    expect(fit.preWidth).toBeGreaterThan(200);
    expect(fit.preHeight).toBeGreaterThan(60);
    expect(fit.scrollWidth).toBeLessThanOrEqual(fit.innerWidth);
  });

  test('prestations, journal et email : mise en page mobile sans casse', async ({ page }) => {
    await page.goto('/');

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });

      const email = await page.locator('.contact__email').evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const text = element.querySelector('.contact__email-text');
        return {
          height: rect.height,
          right: rect.right,
          fontSize: Number.parseFloat(getComputedStyle(element).fontSize),
          whiteSpace: text ? getComputedStyle(text).whiteSpace : '',
        };
      });
      expect(email.whiteSpace, `email à ${width}px`).toBe('nowrap');
      expect(email.height, `email sur une ligne à ${width}px`).toBeLessThan(email.fontSize * 1.4);
      expect(email.right, `email dans la page à ${width}px`).toBeLessThanOrEqual(width - 19);

      const icons = await page.locator('.icon-frames').evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return { width: rect.width, height: rect.height, right: rect.right };
        }),
      );
      for (const icon of icons) {
        expect(icon.width, `icône à ${width}px`).toBeCloseTo(icons[0].width, 0);
        expect(icon.height, `icône à ${width}px`).toBeCloseTo(icons[0].height, 0);
        expect(icon.right, `icône dans la page à ${width}px`).toBeLessThanOrEqual(width - 19);
      }
    }

    // Journal : le texte commence en haut de la carte, l’illustration est rangée en bas à droite.
    await page.setViewportSize({ width: 390, height: 844 });
    const journal = await page.evaluate(() => {
      const card = document.querySelector('.journal-card')?.getBoundingClientRect();
      const body = document.querySelector('.journal-card__body')?.getBoundingClientRect();
      const art = document.querySelector('.journal-card__art')?.getBoundingClientRect();
      return {
        cardTop: card?.top ?? 0,
        cardBottom: card?.bottom ?? 0,
        bodyTop: body?.top ?? 0,
        bodyBottom: body?.bottom ?? 0,
        artTop: art?.top ?? 0,
        artBottom: art?.bottom ?? 0,
      };
    });
    expect(journal.bodyTop - journal.cardTop).toBeLessThan(40);
    expect(journal.artTop).toBeGreaterThanOrEqual(journal.bodyBottom);
    expect(journal.artBottom).toBeLessThanOrEqual(journal.cardBottom);
  });
});
