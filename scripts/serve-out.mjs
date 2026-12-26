// Serves out/ like GitHub Pages: index.html of a folder, 404.html for a miss, gzip for text.
// Usage: node scripts/serve-out.mjs [port]   (default: PORT, or 3005). Run `npm run build` first.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';
import { BASE_PATH as BASE } from '../app/site.ts';

const OUT = join(import.meta.dirname, '../out');
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 3005);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.md': 'text/markdown; charset=utf-8', '.xml': 'application/xml',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

function resolve(path) {
  if (!path.startsWith(`${BASE}/`)) return null;
  // normalize on an absolute path cannot leave it
  const file = join(OUT, normalize(decodeURIComponent(path.slice(BASE.length))));
  if (!existsSync(file)) return null;
  if (!statSync(file).isDirectory()) return file;
  return existsSync(join(file, 'index.html')) ? join(file, 'index.html') : null;
}

createServer((req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  if (BASE && path === BASE) return res.writeHead(301, { location: `${BASE}/` }).end();
  const file = resolve(path);
  const body = file ?? join(OUT, '404.html');
  const type = TYPES[extname(body)] ?? 'application/octet-stream';
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
  if (file && range) {
    // Safari and Chrome ask for films in parts
    const size = statSync(file).size;
    const start = Number(range[1]);
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size) return res.writeHead(416, { 'content-range': `bytes */${size}` }).end();
    res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 });
    return createReadStream(file, { start, end }).pipe(res);
  }
  const gzip = /^(text|application\/(json|xml|manifest)|image\/svg)/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(file ? 200 : 404, { 'content-type': type, 'accept-ranges': 'bytes', ...(gzip && { 'content-encoding': 'gzip', vary: 'accept-encoding' }) });
  const stream = createReadStream(body);
  (gzip ? stream.pipe(createGzip()) : stream).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}${BASE}/`));
