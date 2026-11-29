import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const siteDir = path.join(root, 'site');
const configPath = path.join(root, 'kbs.json');
const port = Number(process.env.PORT || 4173);

const MIME = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
  '.csv': 'text/csv; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.zip': 'application/zip',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
}));

const DOWNLOAD_EXTENSIONS = new Set(['.pdf', '.csv', '.md', '.zip', '.xlsx', '.docx']);

function sendFile(req, res, file, status = 200) {
  const stat = fs.statSync(file);
  const type = MIME.get(path.extname(file).toLowerCase()) || 'application/octet-stream';
  const headers = {
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': 'no-store',
  };
  if (DOWNLOAD_EXTENSIONS.has(path.extname(file).toLowerCase())) {
    const name = encodeURIComponent(path.basename(file)).replace(/['()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
    headers['Content-Disposition'] = `inline; filename*=UTF-8''${name}`;
  }
  res.writeHead(status, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  fs.createReadStream(file).pipe(res);
}

function resolveRequestPath(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, 'http://localhost').pathname);
  } catch {
    return null;
  }
  if (pathname === '/') pathname = '/index.html';
  if (pathname.endsWith('/')) pathname += 'index.html';
  const resolved = path.normalize(path.join(distDir, pathname));
  if (resolved !== distDir && !resolved.startsWith(distDir + path.sep)) return null;
  return resolved;
}

await build();

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end('Method Not Allowed');
    return;
  }
  const file = resolveRequestPath(req.url || '/');
  if (!file) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  try {
    let target = file;
    let stat = await fsp.stat(target);
    if (stat.isDirectory()) {
      target = path.join(target, 'index.html');
      stat = await fsp.stat(target);
    }
    sendFile(req, res, target);
  } catch {
    const notFound = path.join(distDir, '404.html');
    try {
      sendFile(req, res, notFound, 404);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log('');
  console.log(`本地预览：http://localhost:${port}`);
  console.log('改动 site/ 或 kbs.json 会自动重新构建。');
});

const watched = new Map();
let watchedConfigSlugs = new Set();

function watchDir(dir) {
  if (!dir || watched.has(dir)) return false;
  try {
    if (!fs.statSync(dir).isDirectory()) return false;
  } catch {
    return false;
  }
  try {
    const watcher = fs.watch(dir, { recursive: true }, triggerRebuild);
    watcher.on('error', () => {});
    watched.set(dir, watcher);
    return true;
  } catch (error) {
    console.warn(`无法监听目录：${dir}（${error.message}）`);
    return false;
  }
}

async function syncWatchedKbs() {
  let config;
  try {
    config = JSON.parse(await fsp.readFile(configPath, 'utf8'));
  } catch {
    // The build reports config problems; keep watching what we already have.
    return;
  }
  const next = new Set();
  for (const kb of Array.isArray(config.kbs) ? config.kbs : []) {
    if (!kb?.source) continue;
    next.add(kb.source);
    watchDir(path.resolve(root, kb.source));
  }
  for (const source of watchedConfigSlugs) {
    if (next.has(source)) continue;
    const dir = path.resolve(root, source);
    const watcher = watched.get(dir);
    if (!watcher) continue;
    watcher.close();
    watched.delete(dir);
  }
  watchedConfigSlugs = next;
}

watchDir(siteDir);

/* Watch the repository root non-recursively so an editor that saves
   kbs.json by renaming a temp file still triggers a rebuild. */
const configTimer = { id: null };
let watchingConfig = false;
try {
  fs.watch(root, (_event, filename) => {
    if (filename && String(filename) !== 'kbs.json') return;
    clearTimeout(configTimer.id);
    configTimer.id = setTimeout(async () => {
      await syncWatchedKbs();
      rebuild();
    }, 180);
  });
  watchingConfig = true;
} catch {
  // The build reports a missing config. Do not fail startup over it.
}

await syncWatchedKbs();
if (!watchingConfig) console.warn('未能监听 kbs.json；修改该文件后请重新启动本地服务。');

let rebuildTimer;
let rebuilding = false;
let rebuildAgain = false;

async function rebuild() {
  if (rebuilding) {
    rebuildAgain = true;
    return;
  }
  rebuilding = true;
  try {
    await build();
    console.log('已重新构建。刷新浏览器即可看到改动。');
  } catch (error) {
    console.error(`重新构建失败：${error.message}`);
  } finally {
    rebuilding = false;
    if (rebuildAgain) {
      rebuildAgain = false;
      triggerRebuild();
    }
  }
}

function triggerRebuild() {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(rebuild, 180);
}
