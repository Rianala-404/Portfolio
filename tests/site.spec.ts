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

    await expect(page).toHaveTitle('Rianala — Développeur & consultant freelance');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Bonjour, moi c’est');
    await expect(page.locator('h1')).toContainText('Rianala.');

    const metaDescription = page.locator('meta[name="description"]');
    await expect(metaDescription).toHaveAttribute(
      'content',
      /Sites et applications web, applications mobiles/,
    );
    expect((await metaDescription.getAttribute('content'))?.length ?? 0).toBeLessThanOrEqual(160);
    const ogDescription = page.locator('meta[property="og:description"]');
    expect((await ogDescription.getAttribute('content'))?.length ?? 0).toBeLessThanOrEqual(125);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rianala-portfolio.pages.dev/',
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://rianala-portfolio.pages.dev/og-default.png',
    );

    for (const id of [
      'prestations',
      'projets',
      'deroule',
      'journal',
      'a-propos',
      'parcours',
      'faq',
      'contact',
    ]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    expect(await page.locator('body').innerText()).not.toMatch(/sur devis/i);

    await expect(page.locator('#projets')).toBeVisible();
    await expect(page.locator('.project-card')).toHaveCount(2);
    await expect(page.locator('.project-card__link').nth(0)).toHaveAttribute(
      'href',
      '/projets/portfolio/',
    );
    await expect(page.locator('.project-card__link').nth(1)).toHaveAttribute(
      'href',
      '/projets/flowdesk/',
    );
    await expect(page.locator('.project-card__title')).toHaveText([
      'Portfolio éditorial',
      'FlowDesk',
    ]);
    await expect(page.locator('.site-nav a[href="/#projets"]')).toHaveText('Projets');

    // Le brouillon _modele ne doit pas fuiter.
    await expect(page.locator('body')).not.toContainText('Modèle de projet');

    await expect(page.locator('.hero__actions .btn--primary')).toHaveAttribute('href', '#contact');
    await expect(page.locator('.hero__actions .btn--ghost')).toHaveAttribute('href', '#deroule');

    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-terminal-full]')
          ?.textContent?.includes('des outils fiables, clairs et bien faits') === true,
      undefined,
      { timeout: 9_000 },
    );

    expect(errors).toEqual([]);
  });

  test('thème clair unique, en-tête fixée et opaque', async ({ page }) => {
    const errors = collectErrors(page);
    // Même si le système est en sombre, le site reste en clair.
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    const html = page.locator('html');
    const header = page.locator('.site-header');

    await expect(html).not.toHaveAttribute('data-theme', /.*/);
    await expect(page.locator('[data-theme-toggle]')).toHaveCount(0);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#FCFAF5');

    const themeState = await page.evaluate(() => ({
      colorScheme: getComputedStyle(document.documentElement).colorScheme,
      bodyBackground: getComputedStyle(document.body).backgroundColor,
      bodyColor: getComputedStyle(document.body).color,
    }));
    expect(themeState).toEqual({
      colorScheme: 'light',
      bodyBackground: 'rgb(252, 250, 245)',
      bodyColor: 'rgb(46, 42, 36)',
    });

    const headerStyle = await header.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        position: style.position,
        background: style.backgroundColor,
        backdrop: style.backdropFilter,
      };
    });
    expect(headerStyle.position).toBe('sticky');
    expect(headerStyle.background).toBe('rgb(252, 250, 245)');
    expect(headerStyle.backdrop === 'none' || headerStyle.backdrop === '').toBe(true);

    await page.evaluate(() => window.scrollTo(0, 1400));
    expect(
      await header.evaluate((element) => Math.round(element.getBoundingClientRect().top)),
    ).toBe(0);

    await expect(page.locator('.status-pill')).toHaveCount(0);

    expect(errors).toEqual([]);
  });

  test('ASCII animés : les trames des prestations, du déroulé et de la bulle de message défilent', async ({
    page,
  }) => {
    await page.goto('/');

    const firstIcon = page.locator('.icon-frames').first();
    const connector = page.locator('.process__connector');
    const message = page.locator('.message-bubble');

    await firstIcon.scrollIntoViewIfNeeded();
    const iconBefore = await firstIcon.getAttribute('data-frame');
    await page.waitForFunction(
      (previous) => document.querySelector('.icon-frames')?.getAttribute('data-frame') !== previous,
      iconBefore,
      { timeout: 4_000 },
    );

    await expect(page.locator('.icon-frames')).toHaveCount(3);
    await expect(firstIcon.locator('pre')).toHaveCount(4);
    await expect(page.locator('.icon-frames').nth(1).locator('pre')).toHaveCount(4);
    await expect(page.locator('.icon-frames').nth(2).locator('pre')).toHaveCount(4);

    await connector.scrollIntoViewIfNeeded();
    const connectorBefore = await connector.getAttribute('data-frame');
    await page.waitForFunction(
      (previous) =>
        document.querySelector('.process__connector')?.getAttribute('data-frame') !== previous,
      connectorBefore,
      { timeout: 4_000 },
    );

    await message.scrollIntoViewIfNeeded();
    const messageBefore = await message.getAttribute('data-frame');
    await page.waitForFunction(
      (previous) =>
        document.querySelector('.message-bubble')?.getAttribute('data-frame') !== previous,
      messageBefore,
      { timeout: 4_000 },
    );
    await expect(message.locator('pre')).toHaveCount(6);
  });

  test('terminal du hero : le rail et le bloc ne bougent pas pendant la frappe', async ({
    page,
  }) => {
    await page.goto('/');

    const boxOf = () =>
      page.locator('.terminal').evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
      });

    const before = await boxOf();
    await page.waitForFunction(
      () =>
        document
          .querySelector('[data-terminal-full]')
          ?.textContent?.includes('des outils fiables, clairs et bien faits') === true,
      undefined,
      { timeout: 9_000 },
    );
    const after = await boxOf();

    expect(after.x).toBeCloseTo(before.x, 0);
    expect(after.y).toBeCloseTo(before.y, 0);
    expect(after.width).toBeCloseTo(before.width, 0);
    expect(after.height).toBeCloseTo(before.height, 0);
  });

  test('prestations : colonnes éditoriales et icônes ASCII de dimensions identiques', async ({
    page,
  }) => {
    await page.goto('/');
    await page.locator('#prestations').scrollIntoViewIfNeeded();
    await expect(page.locator('.service')).toHaveCount(3);

    const icons = page.locator('.icon-frames');
    await expect(icons).toHaveCount(3);

    const data = await icons.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        const frames = [...element.querySelectorAll('pre')].map((pre) =>
          (pre.textContent ?? '').split('\n'),
        );
        return { width: rect.width, height: rect.height, frames };
      }),
    );

    for (const icon of data) {
      expect(icon.frames).toHaveLength(4);
      for (const frame of icon.frames) {
        expect(frame).toHaveLength(7);
        for (const line of frame) {
          expect(Array.from(line)).toHaveLength(17);
        }
      }
    }

    expect(data[1].width).toBeCloseTo(data[0].width, 0);
    expect(data[2].width).toBeCloseTo(data[0].width, 0);
    expect(data[1].height).toBeCloseTo(data[0].height, 0);
    expect(data[2].height).toBeCloseTo(data[0].height, 0);

    // Les prestations ne sont pas des cartes.
    const radius = await page
      .locator('.service')
      .first()
      .evaluate((element) => getComputedStyle(element).borderRadius);
    expect(radius).toBe('0px');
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
      'mailto:mamitiana.rianalaa@gmail.com?subject=Bonjour%20Rianala%2C%20parlons%20de%20mon%20projet',
    );
    expect(mailtoLinks).toContain('mailto:mamitiana.rianalaa@gmail.com');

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

  test('pages secondaires : mentions légales, étude de cas et 404', async ({ page }) => {
    let response = await page.goto('/mentions-legales/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Mentions légales');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rianala-portfolio.pages.dev/mentions-legales/',
    );

    response = await page.goto('/projets/portfolio/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Portfolio éditorial');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://rianala-portfolio.pages.dev/projets/portfolio/',
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/rianala-portfolio\.pages\.dev\/_astro\/og\..+\.png$/,
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      'content',
      '1200',
    );
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
      'content',
      '630',
    );
    expect(
      (await page.locator('meta[property="og:description"]').getAttribute('content'))?.length ?? 0,
    ).toBeLessThanOrEqual(125);
    await expect(page.locator('.project__gallery img')).toHaveCount(1);
    await expect(page.locator('.project__footer a[href="/#contact"]')).toBeVisible();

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

  test('sitemap et étude de cas : projet publié référencé, lisible sur mobile', async ({
    page,
  }) => {
    const sitemap = await page.request.get('/sitemap-0.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    expect(xml).toContain('https://rianala-portfolio.pages.dev/');
    expect(xml).toContain('https://rianala-portfolio.pages.dev/mentions-legales/');
    expect(xml).toContain('https://rianala-portfolio.pages.dev/projets/portfolio/');
    expect(xml).toContain('https://rianala-portfolio.pages.dev/projets/flowdesk/');

    await page.setViewportSize({ width: 320, height: 700 });
    for (const [path, title] of [
      ['/projets/portfolio/', 'Portfolio éditorial'],
      ['/projets/flowdesk/', 'FlowDesk'],
    ]) {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveText(title);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
    }
  });
});

test.describe('Sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('le contenu reste lisible, le terminal et les ASCII sont statiques', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).not.toHaveClass(/\bjs\b/);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(
      'rgb(252, 250, 245)',
    );

    const terminal = page.locator('[data-terminal-full]');
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('des outils fiables, clairs et bien faits');

    // Les trames ASCII n’ont pas d’attribut data-frame : la première est visible, sans animation.
    await expect(page.locator('.icon-frames').first()).not.toHaveAttribute('data-frame', /.*/);
    expect(
      await page.evaluate(() => {
        const frame = document.querySelector('.icon-frames pre');
        return frame ? getComputedStyle(frame).opacity : 'missing';
      }),
    ).toBe('1');

    // Les contrôles qui dépendent de JS ne sont pas affichés ; les liens du pied de page prennent le relais.
    await expect(page.locator('.menu-toggle')).toBeHidden();
    await expect(page.locator('.site-footer__nav a')).toHaveCount(5);
  });
});

test.describe('Mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });

  test('terminal affiché d’emblée et animations désactivées', async ({ page }) => {
    await page.goto('/');
    const terminal = page.locator('[data-terminal-full]');
    await expect(terminal).toBeVisible();
    await expect(terminal).toContainText('rianala — développeur freelance');
    await expect(terminal).toContainText('des outils fiables, clairs et bien faits');

    const animationNames = await page.evaluate(() => {
      const selectors = ['.t-cursor', '.coffee__layer', '.wordmark__cursor'];
      return selectors.map((selector) => {
        const element = document.querySelector(selector);
        return element ? getComputedStyle(element).animationName : 'missing';
      });
    });
    for (const name of animationNames) {
      expect(name).toBe('none');
    }

    // Les trames ASCII restent sur la première image.
    await page.locator('.icon-frames').first().scrollIntoViewIfNeeded();
    await expect(page.locator('.icon-frames').first()).toHaveAttribute('data-frame', '0');
    await page.waitForTimeout(1600);
    await expect(page.locator('.icon-frames').first()).toHaveAttribute('data-frame', '0');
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
