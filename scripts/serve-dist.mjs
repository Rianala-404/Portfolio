// Serveur statique minimal pour les tests locaux et la CI.
// Sert `dist/` en appliquant les en-têtes de `dist/_headers` (comme Cloudflare Pages).

import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const host = process.env.HOST ?? '127.0.0.1';
const port = Number(process.env.PORT ?? 4400);

const headersSource = await readFile(join(root, '_headers'), 'utf8');
const rules = [];
let currentRule = null;

for (const line of headersSource.split('\n')) {
  if (!line.trim()) continue;
  if (!line.startsWith(' ')) {
    currentRule = { pattern: line.trim(), headers: {} };
    rules.push(currentRule);
  } else if (currentRule) {
    const separator = line.indexOf(':');
    const name = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    currentRule.headers[name] = value;
  }
}

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

/** @param {string} requestPath @param {import('node:http').ServerResponse} response */
function applyHeaders(requestPath, response) {
  for (const rule of rules) {
    const matches =
      rule.pattern === '/*' ||
      (rule.pattern.endsWith('/*') && requestPath.startsWith(rule.pattern.slice(0, -1)));
    if (!matches) continue;
    for (const [name, value] of Object.entries(rule.headers)) {
      response.setHeader(name, value);
    }
  }
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', `http://${host}:${port}`);
    let requestPath = decodeURIComponent(url.pathname);
    if (requestPath.endsWith('/')) requestPath += 'index.html';

    const filePath = normalize(join(root, requestPath));
    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    let fileStat;
    try {
      fileStat = await stat(filePath);
    } catch {
      fileStat = null;
    }

    const finalPath = fileStat?.isDirectory() ? join(filePath, 'index.html') : filePath;
    const body = await readFile(finalPath);

    applyHeaders(requestPath, response);
    response.writeHead(200, {
      'Content-Type': mimeTypes[extname(finalPath)] ?? 'application/octet-stream',
    });
    response.end(body);
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  }
});

server.listen(port, host, () => {
  console.log(`Test server: http://${host}:${port}`);
});
