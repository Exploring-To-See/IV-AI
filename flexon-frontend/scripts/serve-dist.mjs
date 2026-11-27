#!/usr/bin/env node
// Dependency-free static server for the web export in dist/. It answers URLs
// the way the production nginx is configured to (see dist/.nginx/routes.conf,
// written by postexport-pwa.mjs):
//
//   1. the exact file                    /manifest.webmanifest
//   2. path + ".html"                    /play/sports      -> /play/sports.html
//   3. path + "/index.html"              /play             -> /play/index.html
//   4. a dynamic shell                   /play/t/anything  -> /play/t/[id].html
//   5. /+not-found.html with status 404
//
// Dynamic shells are found by scanning dist/ for `[param].html` files, so new
// dynamic routes need no change here.
//
// Usage: node scripts/serve-dist.mjs   (PORT, default 4321; HOST, default 127.0.0.1)
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { findDynamicShells, listFiles, resolveRoute } from './lib/static-routes.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// DIST_DIR lets parallel builds use separate folders (default dist).
const distDir = join(root, process.env.DIST_DIR || 'dist');
const port = Number(process.env.PORT ?? 4321);
const host = process.env.HOST ?? '127.0.0.1';

if (!existsSync(join(distDir, 'index.html'))) {
  console.error('dist/index.html not found. Run `npm run build:web` first.');
  process.exit(1);
}

/** The file index, rescanned at most once a second so a rebuild is picked up. */
let index = { at: 0, files: [], fileSet: new Set(), shells: [] };
function scan() {
  if (Date.now() - index.at > 1000) {
    const files = listFiles(distDir);
    index = { at: Date.now(), files, fileSet: new Set(files), shells: findDynamicShells(files) };
  }
  return index;
}

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function cacheControl(file) {
  // Hashed build output never changes; everything else is revalidated.
  if (file.startsWith('/_expo/static/') || file.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  return 'no-cache';
}

const server = createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Bad request');
    return;
  }
  // Dot-folders (dist/.nginx) are never served; nginx denies them too.
  if (pathname.includes('\0') || pathname.split('/').some((part) => part.startsWith('.'))) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }

  const { fileSet, shells } = scan();
  const { file, status } = resolveRoute(pathname, fileSet, shells);
  if (!file) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }

  const absolute = join(distDir, file);
  let size;
  try {
    size = statSync(absolute).size;
  } catch {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }
  const headers = {
    'Content-Type': contentTypes[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': size,
    'Cache-Control': cacheControl(file),
    'X-Content-Type-Options': 'nosniff',
  };
  if (file === '/sw.js') headers['Service-Worker-Allowed'] = '/';
  response.writeHead(status, headers);
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(absolute).pipe(response);
});

server.listen(port, host, () => {
  const { files, shells } = scan();
  console.log(`FLEXON dist served at http://${host}:${port}`);
  console.log(`${files.length} files, ${shells.length} dynamic shells:`);
  for (const shell of shells) console.log(`  ${shell.route}  ->  ${shell.file}`);
});
