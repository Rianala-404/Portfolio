import { expect, test } from '@playwright/test';

function collectErrors(page: import('@playwright/test').Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => {
    errors.push(error.message);
  });
  return errors;
}

test.describe('Page d’accueil', () => {
  test('structure, contenu et métadonnées', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto('/');

    await expect(page).toHaveTitle('Rianala — Développeur full-stack freelance');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Bonjour, moi c’est');
    await expect(page.locator('h1')).toContainText('Rianala.');

    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute(
      'content',
      /Applications et sites web sur mesure/,
    );

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rianala.dev/',
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://rianala.dev/og-default.png',
    );

    for (const id of [
      'prestations',
      'deroule',
      'journal',
      'a-propos',
      'parcours',
      'faq',
      'contact',
    ]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    // La section Projets reste masquée tant qu’aucun projet n’est publié.
    await expect(page.locator('#projets')).toHaveCount(0);
    await expect(page.locator('a[href="/#projets"]')).toHaveCount(0);

    // Le brouillon de modèle ne doit jamais apparaître.
    await expect(page.locator('body')).not.toContainText('Modèle de projet');

    await expect(page.locator('.hero__actions .btn--primary')).toHaveAttribute('href', '#contact');
    await expect(page.locator('.hero__actions .btn--ghost')).toHaveAttribute('href', '#deroule');

    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-terminal-full]')
          ?.textContent?.includes('des outils web fiables, clairs et bien faits') === true,
      undefined,
      { timeout: 9_000 },
    );

    expect(errors).toEqual([]);
  });

  test('thème : bascule, persistance et meta theme-color', async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto('/');

    const html = page.locator('html');
    const toggle = page.locator('[data-theme-toggle]');
    const themeMeta = page.locator('meta[name="theme-color"]');

    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(themeMeta).toHaveAttribute('content', '#F8F4EA');

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(themeMeta).toHaveAttribute('content', '#0E1420');
    expect(await page.evaluate(() => localStorage.getItem('rianala-theme'))).toBe('dark');

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(
      'rgb(14, 20, 32)',
    );

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(await page.evaluate(() => localStorage.getItem('rianala-theme'))).toBe('light');

    expect(errors).toEqual([]);
  });

  test('FAQ : accordéon natif, une seule réponse ouverte', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('.faq__item');
    await expect(items).toHaveCount(6);
    await expect(items.nth(0)).toHaveAttribute('open', '');
    await expect(items.nth(1)).not.toHaveAttribute('open', '');

    await items.nth(1).locator('summary').click();
    await expect(items.nth(1)).toHaveAttribute('open', '');
    await expect(items.nth(0)).not.toHaveAttribute('open', '');

    await items.nth(1).locator('summary').click();
    await expect(items.nth(1)).not.toHaveAttribute('open', '');
  });

  test('liens : ancres valides, email et GitHub', async ({ page }) => {
    await page.goto('/');

    const internalLinks = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="/#"], a[href^="#"]')]
        .map((link) => link.getAttribute('href') ?? '')
        .filter((href, index, list) => list.indexOf(href) === index)
        .map((href) => ({
          href,
          exists: Boolean(document.querySelector(href.startsWith('/#') ? href.slice(1) : href)),
        })),
    );
    expect(internalLinks.length).toBeGreaterThan(0);
    for (const link of internalLinks) {
      expect(link.exists, `ancre ${link.href}`).toBe(true);
    }

    const mailtoLinks = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="mailto:"]')].map((link) => link.getAttribute('href')),
    );
    expect(mailtoLinks).toContain(
      'mailto:contact@rianala.dev?subject=Bonjour%20Rianala%2C%20parlons%20de%20mon%20projet',
    );
    expect(mailtoLinks).toContain('mailto:contact@rianala.dev');

    await expect(page.locator('.site-footer a[href*="github.com"]')).toHaveAttribute(
      'href',
      'https://github.com/Rianala-404/Portfolio',
    );
    await expect(page.locator('.site-footer a[href="/mentions-legales/"]')).toBeVisible();
  });

  test('responsive : aucun débordement horizontal de 320 à 1440 px', async ({ page }) => {
    await page.goto('/');
    for (const width of [320, 360, 390, 600, 768, 900, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth, `largeur ${width}px`).toBeLessThanOrEqual(overflow.innerWidth);
    }
  });

  test('pages secondaires : mentions légales et 404', async ({ page }) => {
    let response = await page.goto('/mentions-legales/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Mentions légales');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rianala.dev/mentions-legales/',
    );

    response = await page.goto('/404.html');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Oups, cette page a pris la tangente.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('.not-found a[href="/"]')).toBeVisible();
    await expect(page.locator('.ghost')).toBeVisible();
  });
});

test.describe('Sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('le contenu reste lisible, le terminal est statique, le thème suit le système', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).not.toHaveClass(/\bjs\b/);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(
      'rgb(14, 20, 32)',
    );

    const terminal = page.locator('[data-terminal-full]');
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('des outils web fiables, clairs et bien faits');

    // Les contrôles qui dépendent de JS ne sont pas affichés ; les liens du pied de page prennent le relais.
    await expect(page.locator('.theme-toggle')).toBeHidden();
    await expect(page.locator('.menu-toggle')).toBeHidden();
    await expect(page.locator('.site-footer__nav a')).toHaveCount(4);
  });
});

test.describe('Mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });

  test('terminal affiché d’emblée et animations désactivées', async ({ page }) => {
    await page.goto('/');
    const terminal = page.locator('[data-terminal-full]');
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('rianala — développeur full-stack');
    await expect(terminal).toContainText('des outils web fiables, clairs et bien faits');

    const animationNames = await page.evaluate(() => {
      const names = ['.t-cursor', '.status-pill__dot', '.coffee__layer', '.wordmark__cursor'].map(
        (selector) => {
          const element = document.querySelector(selector);
          return element ? getComputedStyle(element).animationName : 'missing';
        },
      );
      return names;
    });
    for (const name of animationNames) {
      expect(name).toBe('none');
    }
  });
});

test('CSP stricte, zéro requête tierce, zéro erreur console', async ({ page, baseURL }) => {
  const errors = collectErrors(page);
  const origins = new Set<string>();
  page.on('request', (request) => {
    origins.add(new URL(request.url()).origin);
  });

  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  const csp = response?.headers()['content-security-policy'] ?? '';
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("script-src 'self' 'sha256-");
  expect(csp).not.toContain('unsafe-inline');
  expect(csp).toContain("frame-ancestors 'none'");

  await page.waitForTimeout(800);
  expect([...origins]).toEqual([new URL(baseURL ?? 'http://127.0.0.1:4400').origin]);

  const inlineScripts = await page.evaluate(() =>
    [...document.querySelectorAll('script:not([src])')].map((script) =>
      script.getAttribute('type'),
    ),
  );
  expect(inlineScripts).toEqual(['application/ld+json']);
  expect(await page.locator('style').count()).toBe(0);
  expect(await page.locator('[style]').count()).toBe(0);
  expect(errors).toEqual([]);
});
