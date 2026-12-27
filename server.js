import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createBrotliCompress, createGzip } from 'node:zlib';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const BLOCKED_ROOT_FILES = new Set([
  'server.js',
  'package.json',
  'package-lock.json',
  'README.md',
  '.firebaserc',
  '.gcloudignore',
  '.gitignore',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

const COMPRESSIBLE = new Set([
  '.html',
  '.css',
  '.js',
  '.mjs',
  '.json',
  '.svg',
  '.txt',
  '.xml',
]);

function cacheControlFor(relPath, ext) {
  if (ext === '.html') return 'no-cache, must-revalidate';
  if (relPath.startsWith('assets/')) return 'public, max-age=31536000, immutable';
  return 'public, max-age=300';
}

function isAllowedPath(relPath) {
  if (!relPath || relPath.startsWith('..') || path.isAbsolute(relPath)) return false;
  const segments = relPath.split(path.sep);
  if (segments.some((s) => s.startsWith('.'))) return false;
  if (segments.length === 1 && BLOCKED_ROOT_FILES.has(segments[0])) return false;
  return true;
}

async function resolveTarget(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalized = decoded === '/' ? '/index.html' : decoded.endsWith('/') ? `${decoded}index.html` : decoded;
  const cleanRel = normalized.replace(/^\/+/, '');
  const absPath = path.resolve(ROOT_DIR, cleanRel);
  const relPath = path.relative(ROOT_DIR, absPath);

  if (!isAllowedPath(relPath)) return null;

  try {
    const info = await stat(absPath);
    if (info.isFile()) return { absPath, relPath, info };
  } catch {
    return null;
  }
  return null;
}

function sendFile(req, res, file, statusCode = 200) {
  const ext = path.extname(file.absPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': statusCode === 200 ? cacheControlFor(file.relPath, ext) : 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  };

  if (req.method === 'HEAD') {
    headers['Content-Length'] = String(file.info.size);
    res.writeHead(statusCode, headers);
    res.end();
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  if (COMPRESSIBLE.has(ext) && file.info.size > 1024) {
    if (acceptEncoding.includes('br')) {
      headers['Content-Encoding'] = 'br';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(statusCode, headers);
      createReadStream(file.absPath).pipe(createBrotliCompress()).pipe(res);
      return;
    }
    if (acceptEncoding.includes('gzip')) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(statusCode, headers);
      createReadStream(file.absPath).pipe(createGzip()).pipe(res);
      return;
    }
  }

  headers['Content-Length'] = String(file.info.size);
  res.writeHead(statusCode, headers);
  createReadStream(file.absPath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
    res.end('Method Not Allowed');
    return;
  }

  const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const file = await resolveTarget(parsedUrl.pathname);

  if (file) {
    sendFile(req, res, file, 200);
    return;
  }

  const notFound = await resolveTarget('/404.html');
  if (notFound) {
    sendFile(req, res, notFound, 404);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.listen(PORT, HOST, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
