// @ts-check
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

/**
 * Ajoute les hashes SHA-256 des blocs JSON-LD à la CSP de `dist/_headers`.
 * La CSP reste ainsi `script-src 'self'` sans `unsafe-inline`, tout en
 * autorisant les données structurées intégrées au HTML.
 */
/**
 * @returns {import('astro').AstroIntegration}
 */
function cspJsonLdHashes() {
  return {
    name: 'csp-jsonld-hashes',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const headersPath = join(distDir, '_headers');
        const hashes = new Set();

        /** @param {string} directory */
        async function scan(directory) {
          const entries = await readdir(directory, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = join(directory, entry.name);
            if (entry.isDirectory()) {
              await scan(fullPath);
              continue;
            }
            if (!entry.name.endsWith('.html')) {
              continue;
            }
            const html = await readFile(fullPath, 'utf8');
            const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
            for (const match of html.matchAll(pattern)) {
              hashes.add(createHash('sha256').update(match[1], 'utf8').digest('base64'));
            }
          }
        }

        await scan(distDir);

        if (hashes.size === 0) {
          return;
        }

        const headers = await readFile(headersPath, 'utf8');
        const sources = [...hashes]
          .sort()
          .map((hash) => `'sha256-${hash}'`)
          .join(' ');
        const patched = headers.replace(
          /(Content-Security-Policy:[^\n]*?script-src 'self')(?=;)/,
          `$1 ${sources}`,
        );

        if (patched === headers) {
          logger.warn('CSP : hash JSON-LD non injecté (directive script-src introuvable).');
          return;
        }

        await writeFile(headersPath, patched, 'utf8');
        logger.info(`CSP : ${hashes.size} hash JSON-LD injecté(s) dans dist/_headers.`);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://rianala-portfolio.pages.dev',
  integrations: [sitemap(), cspJsonLdHashes()],
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // Les scripts restent des fichiers externes : CSP stricte sans inline.
      assetsInlineLimit: 0,
    },
  },
});
