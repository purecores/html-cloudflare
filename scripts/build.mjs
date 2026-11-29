import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const siteDir = path.join(root, 'site');
const configPath = path.join(root, 'kbs.json');
const distDir = path.join(root, 'dist');

const SKIP_NAMES = new Set(['src', 'drafts', 'node_modules', '.git', '.DS_Store', 'Thumbs.db']);

function log(...args) {
  console.log(...args);
}

function isDirectory(value) {
  try {
    return fs.statSync(value).isDirectory();
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatDate(value) {
  if (!value) return '';
  return String(value).split('-').join('.');
}

function slugify(value) {
  return String(value)
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* Titles are often Chinese, which leaves no ASCII slug. Fall back to a
   stable short hash of the title and source so a KB needs only two fields
   and two folders with the same title stay distinct. */
function derivedSlug(kb) {
  const explicit = kb.slug || slugify(kb.title);
  if (explicit) return explicit;
  const note = `${kb.title || ''}|${kb.source || ''}`;
  const hash = crypto.createHash('sha1').update(note).digest('hex').slice(0, 6);
  return `kb-${hash}`;
}

async function copyTree(from, to) {
  await fsp.mkdir(to, { recursive: true });
  const entries = await fsp.readdir(from, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git') continue;
    const name = entry.name.toLowerCase();
    if (SKIP_NAMES.has(name) || entry.name.startsWith('_') || name.includes('backup')) continue;
    if (entry.isFile() && /^(\.DS_Store|Thumbs\.db)$/i.test(entry.name)) continue;
    const source = path.join(from, entry.name);
    const target = path.join(to, entry.name);
    if (entry.isDirectory()) {
      await copyTree(source, target);
    } else if (entry.isFile()) {
      await fsp.copyFile(source, target);
    }
  }
}

/* Files under a folder and its subfolders, skipping the same names copyTree
   skips, so counts and dates match what actually ships. */
async function walkFiles(dir, prefix = '') {
  const files = [];
  const entries = await fsp.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const name = entry.name.toLowerCase();
    if (SKIP_NAMES.has(name) || entry.name.startsWith('_') || name.includes('backup')) continue;
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...await walkFiles(path.join(dir, entry.name), relative));
    else if (entry.isFile()) files.push(relative);
  }
  return files;
}

function lastGitDate(relativePath) {
  try {
    const value = execFileSync(
      'git',
      ['log', '-1', '--format=%cs', '--', relativePath],
      { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], windowsHide: true },
    ).trim();
    return value || null;
  } catch {
    return null;
  }
}

async function newestMtime(dir, files) {
  let newest = 0;
  for (const file of files) {
    try {
      const stat = await fsp.stat(path.join(dir, file));
      newest = Math.max(newest, stat.mtimeMs);
    } catch {
      // File disappeared between listing and stat.
    }
  }
  return newest ? new Date(newest).toISOString().slice(0, 10) : null;
}

/* Read a knowledge-base folder without touching it: page list and overview
   metadata used for generated titles, subtitles and keyword fallbacks. */
async function scanKb(sourceDir) {
  const pages = [];

  const entries = await fsp.readdir(sourceDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (!/\.html?$/i.test(entry.name)) continue;
    const full = path.join(sourceDir, entry.name);
    const stat = await fsp.stat(full);
    // Headers are all the overview needs; KB pages can be large.
    const head = await readHead(full, stat.size);
    pages.push({
      file: entry.name,
      id: path.basename(entry.name, path.extname(entry.name)),
      mtime: stat.mtimeMs,
      head,
    });
  }

  pages.sort((a, b) => {
    if (a.id === 'index') return -1;
    if (b.id === 'index') return 1;
    return a.file.localeCompare(b.file, 'zh-Hans-CN', { numeric: true });
  });

  if (!pages.length) return { pages, overview: null };

  const overviewPage = pages.find((page) => page.id === 'index') || pages[0];
  const overview = readOverview(overviewPage.head);
  return { pages, overview, overviewFile: overviewPage.file };
}

async function readHead(file, size) {
  const length = Math.min(size, 256 * 1024);
  if (!length) return '';
  const handle = await fsp.open(file, 'r');
  try {
    const buffer = Buffer.alloc(length);
    const { bytesRead } = await handle.read(buffer, 0, length, 0);
    return buffer.subarray(0, bytesRead).toString('utf8');
  } catch {
    return '';
  } finally {
    await handle.close();
  }
}

function readOverview(html) {
  if (!html) return { title: '', description: '', headings: [] };
  const title = firstMatch(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i) || firstMatch(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const description = firstMatch(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
    || firstMatch(html, /<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const headings = [];
  const headingRe = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  let match;
  while ((match = headingRe.exec(html)) && headings.length < 5) {
    const text = textOf(match[1]);
    if (text) headings.push(text);
  }
  return { title: textOf(title), description: textOf(description), headings };
}

function firstMatch(html, pattern) {
  const match = pattern.exec(html);
  return match ? match[1] : '';
}

function textOf(html) {
  return String(html ?? '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, ' ')
    .trim();
}

async function buildLibrary(config) {
  const kbs = [];
  let latestUpdated = '';
  for (const raw of config.kbs) {
    const sourceDir = path.resolve(root, raw.source);
    const exists = isDirectory(sourceDir);
    const scan = exists ? await scanKb(sourceDir) : { pages: [], overview: null };
    const relative = path.relative(root, sourceDir).split(path.sep).join('/');
    const updatedAt = exists
      ? lastGitDate(relative) || await newestMtime(sourceDir, await walkFiles(sourceDir)) || null
      : null;
    if (updatedAt && updatedAt > latestUpdated) latestUpdated = updatedAt;

    const docPages = scan.pages.filter((page) => page.id !== 'index');
    const topics = sanitizeTopics(raw.topics, scan.overview?.headings).slice(0, 5);

    kbs.push({
      slug: derivedSlug(raw),
      source: raw.source,
      title: raw.title || scan.overview?.title || raw.source,
      subtitle: raw.subtitle || scan.overview?.description || '',
      description: raw.description || scan.overview?.description || '',
      topics,
      unit: raw.unit || '篇',
      status: raw.status || (docPages.length ? 'active' : 'empty'),
      order: Number(raw.order ?? 999),
      pageCount: docPages.length,
      updatedAt,
      hasOverview: Boolean(scan.pages.some((page) => page.id === 'index')),
      firstPage: scan.pages[0]?.file || '',
    });
  }
  kbs.sort((a, b) => a.order - b.order || String(a.slug).localeCompare(String(b.slug)));
  return {
    site: { ...(config.site || {}), latestUpdated: latestUpdated || null },
    kbs,
  };
}

function sanitizeTopics(configured, extracted) {
  const list = Array.isArray(configured) && configured.length ? configured : extracted || [];
  const seen = new Set();
  const result = [];
  for (const item of list) {
    const text = textOf(item).slice(0, 18);
    if (!text || seen.has(text)) continue;
    seen.add(text);
    result.push(text);
  }
  return result;
}

function renderCollection(kb) {
  const href = `kb/${encodeURIComponent(kb.slug)}/${kb.hasOverview ? '' : kb.firstPage || ''}`;
  const active = kb.status === 'active';
  const statusLabel = kb.status === 'planned' ? '筹备中' : kb.status === 'empty' ? '空目录' : '';
  const countText = active || kb.status === 'empty' ? `${kb.pageCount}` : '0';
  const unit = kb.unit || '篇';
  const topics = kb.topics?.length
    ? `<ul class="collection-topics" aria-label="关键词">${kb.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul>`
    : '';
  const sub = kb.subtitle ? `<p class="collection-sub">${escapeHtml(kb.subtitle)}</p>` : '';
  const updated = kb.updatedAt ? `<time datetime="${escapeHtml(kb.updatedAt)}">${escapeHtml(formatDate(kb.updatedAt))}</time>` : '';

  const title = active || kb.status === 'empty'
    ? `<a class="collection-link" href="${escapeHtml(href)}">${escapeHtml(kb.title)}</a>`
    : escapeHtml(kb.title);
  const status = kb.status === 'active' ? '' : statusLabel
    ? `<span class="status" data-status="${escapeHtml(kb.status)}">${escapeHtml(statusLabel)}</span>`
    : '';
  const enter = active || kb.status === 'empty'
    ? `<span class="collection-enter" aria-hidden="true"><span>打开</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span>`
    : '';

  return `<li class="collection${active ? '' : ' is-planned'}" data-kb="${escapeHtml(kb.slug)}">
    <div class="collection-meta">
      <span class="collection-count"><strong>${escapeHtml(countText)}</strong><span>${escapeHtml(unit)}</span></span>
      ${status}
      ${updated}
    </div>
    <div class="collection-body">
      <h2>${title}</h2>
      ${sub}
      ${kb.description ? `<p class="collection-desc">${escapeHtml(kb.description)}</p>` : ''}
      ${topics}
    </div>
    ${enter}
  </li>`;
}

function renderIndex(template, library) {
  const active = library.kbs.filter((kb) => kb.status !== 'planned');
  const totalPages = active.reduce((sum, kb) => sum + (kb.pageCount || 0), 0);
  const list = library.kbs.map((kb) => renderCollection(kb)).join('\n  ');
  const updated = library.site.latestUpdated
    ? `<span> · 最近更新 <time datetime="${escapeHtml(library.site.latestUpdated)}">${escapeHtml(formatDate(library.site.latestUpdated))}</time></span>`
    : '';
  const values = {
    title: escapeHtml(library.site.title || '知识库'),
    description: escapeHtml(library.site.description || ''),
    repo: escapeHtml(library.site.repo || ''),
    count: String(active.length),
    pages: String(totalPages),
    list,
    updated,
  };
  return template.replace(/<!--kb:([a-z]+)-->/g, (_, key) => values[key] ?? '');
}

function render404(template, library) {
  return template.replace(/<!--kb:title-->/g, escapeHtml(library.site.title || '知识库'));
}

function writeManifest(dist, library) {  const manifest = {
    name: library.site.title || '知识库',
    short_name: library.site.title || '知识库',
    description: library.site.description || '',
    start_url: './',
    scope: './',
    display: 'standalone',
    background_color: '#f4f2ec',
    theme_color: '#f4f2ec',
    lang: 'zh-CN',
    icons: [
      { src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: 'assets/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return fsp.writeFile(path.join(dist, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8');
}

export async function build() {
  const started = Date.now();
  let config;
  try {
    config = JSON.parse(await fsp.readFile(configPath, 'utf8'));
  } catch (error) {
    throw new Error(`无法读取 kbs.json：${error.message}`);
  }
  if (!config || !Array.isArray(config.kbs)) throw new Error('kbs.json 缺少 kbs 数组。');

  const seen = new Set();
  for (const kb of config.kbs) {
    if (!kb.source) throw new Error('kbs.json 里每一项都需要 source。');
    if (kb.slug && !/^[a-z0-9][a-z0-9-]*$/.test(kb.slug)) {
      throw new Error(`知识库 slug 无效：${kb.slug}`);
    }
    const slug = derivedSlug(kb);
    if (seen.has(slug)) throw new Error(`知识库 slug 重复：${slug}`);
    seen.add(slug);
    const sourceDir = path.resolve(root, kb.source);
    if (sourceDir !== root && !sourceDir.startsWith(root + path.sep)) {
      throw new Error(`知识库 ${slug} 的 source 必须在仓库目录内。`);
    }
  }

  const library = await buildLibrary(config);

  await fsp.rm(distDir, { recursive: true, force: true });
  await fsp.mkdir(distDir, { recursive: true });
  await copyTree(siteDir, distDir);

  for (const kb of library.kbs) {
    if (kb.status === 'planned') continue;
    const sourceDir = path.resolve(root, kb.source);
    if (!isDirectory(sourceDir)) continue;
    await copyTree(sourceDir, path.join(distDir, 'kb', kb.slug));
  }

  const indexTemplate = await fsp.readFile(path.join(siteDir, 'index.html'), 'utf8');
  const notFoundTemplate = await fsp.readFile(path.join(siteDir, '404.html'), 'utf8');
  await fsp.writeFile(path.join(distDir, 'index.html'), renderIndex(indexTemplate, library), 'utf8');
  await fsp.writeFile(path.join(distDir, '404.html'), render404(notFoundTemplate, library), 'utf8');
  await writeManifest(distDir, library);

  const totalPages = library.kbs.reduce((sum, kb) => sum + (kb.pageCount || 0), 0);
  log('');
  log(`构建完成：${library.kbs.filter((kb) => kb.status !== 'planned').length} 个知识库，${totalPages} 篇页面。`);
  log(`输出目录：${distDir}（${Date.now() - started} ms）`);
  return { library };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((error) => {
    console.error('');
    console.error(`构建失败：${error.message}`);
    if (process.env.DEBUG) console.error(error.stack);
    process.exitCode = 1;
  });
}
