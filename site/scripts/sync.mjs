// Copies the Merlon Docs shards under docs/ into the Starlight content folder, and writes the
// sidebar from the guide indexes. The shards stay the source; nothing under src/content/docs/
// except index.mdx and credits.md is edited by hand.
//
// For each shard it takes the title from the `#` heading, rewrites links between shards to site
// URLs, rewrites links to other repository files to GitHub, and links code names and paths in
// inline code to the code (code-links.mjs). Usage (in site/): node scripts/sync.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { buildIndex } from './code-index.mjs';
import { linkCode } from './code-links.mjs';

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repo = resolve(site, '..');
const docs = join(repo, 'docs');
const content = join(site, 'src/content/docs');
const generated = join(site, '.generated');

const GITHUB = `https://github.com/${process.env.GITHUB_REPOSITORY || 'betsalel-williamson/DevilutionX'}`;
const BRANCH = process.env.DOCS_BRANCH || 'master';
const BASE = '/DevilutionX';

// Guide folder under docs/ → URL folder on the site, and the sidebar label.
export const GUIDES = [
  { dir: 'features', url: 'features', label: 'Features' },
  { dir: 'client', url: 'players', label: 'Player guide' },
  { dir: 'modding', url: 'modders', label: 'Modder guide' },
  { dir: 'developer', url: 'contributors', label: 'Contributor guide' },
  { dir: 'glossary', url: 'glossary', label: 'Glossary' },
  { dir: 'appendix', url: 'work-log', label: 'Work log' },
];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

/** The site URL of a docs/ path, or null when the path is outside the guides. */
export function siteUrl(docsPath) {
  const rel = relative(docs, docsPath).split('\\').join('/');
  const guide = GUIDES.find((g) => rel === g.dir || rel.startsWith(`${g.dir}/`));
  if (!guide) return null;
  let rest = rel.slice(guide.dir.length).replace(/^\//, '');
  rest = rest.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/');
  return `${BASE}/${guide.url}/${rest}`.replace(/\/+/g, '/');
}

/** Rewrites one Markdown link target found in the shard at `from`. */
export function rewriteTarget(target, from) {
  if (/^([a-z]+:|#|\/)/i.test(target)) return target;
  const [path, hash = ''] = target.split('#');
  if (!path) return target;
  const abs = resolve(dirname(from), path);
  const anchor = hash ? `#${hash}` : '';
  if (abs.startsWith(docs) && abs.endsWith('.md')) {
    const url = siteUrl(abs);
    if (url) return url + anchor;
  }
  // An image or other file next to the shard is copied with it.
  if (abs.startsWith(docs) && /\.(png|jpe?g|gif|svg|webp)$/i.test(abs) && siteUrl(dirname(abs) + '/x.md')) return target;
  const rel = relative(repo, abs).split('\\').join('/');
  const kind = existsSync(abs) && statSync(abs).isDirectory() ? 'tree' : 'blob';
  return `${GITHUB}/${kind}/${BRANCH}/${rel}${anchor}`;
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Turns each ```mermaid fence into a <pre class="mermaid"> block, which src/components/Footer.astro
 * draws in the browser. Blank lines are dropped, because they would end the HTML block in Markdown.
 */
export function mermaidToHtml(body) {
  return body.replace(/^```mermaid\n([\s\S]*?)^```[ \t]*$/gm, (_, src) => {
    const lines = src.split('\n').filter((l) => l.trim() !== '');
    return `<figure class="dx-diagram"><pre class="mermaid">${escapeHtml(lines.join('\n'))}</pre></figure>`;
  });
}

/** Converts a shard to a Starlight page: front matter from the heading, links rewritten. */
export function convert(text, from, order, codeLinks) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const h1 = lines.findIndex((l) => /^# /.test(l));
  const title = h1 >= 0 ? lines[h1].slice(2).trim() : 'Untitled';
  if (h1 >= 0) lines.splice(h1, 1);
  let body = lines.join('\n').replace(/^\s+/, '');
  let fence = false;
  body = body
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) fence = !fence;
      if (fence) return line;
      return line.replace(/(!?\[[^\]]*\]\()([^)\s]+)(\))/g, (_, a, t, b) => a + rewriteTarget(t, from) + b);
    })
    .join('\n');
  // Player and features pages link paths only (code-links.mjs says why).
  const where = relative(docs, from).split('\\').join('/');
  if (codeLinks) body = linkCode(body, { ...codeLinks, names: !/^(client|features)\//.test(where) });
  body = mermaidToHtml(body);
  const fm = ['---', `title: ${JSON.stringify(title.replace(/`/g, ''))}`];
  fm.push(`editUrl: ${JSON.stringify(`${GITHUB}/edit/${BRANCH}/${relative(repo, from).split('\\').join('/')}`)}`);
  if (order !== undefined) fm.push('sidebar:', `  order: ${order}`);
  fm.push('---', '');
  return { title, text: fm.join('\n') + body };
}

/** The ordered links of an index: under `## Contents` when there is one, else every list item. */
function indexLinks(file) {
  const text = readFileSync(file, 'utf8');
  const start = text.indexOf('\n## Contents');
  const part = start >= 0 ? text.slice(start) : text;
  return [...part.matchAll(/^\s*- \[([^\]]+)\]\(([^)#]+\.md)\)/gm)].map((m) => ({ label: m[1].replace(/`/g, ''), file: resolve(dirname(file), m[2]) }));
}

/** A sidebar group for one index, recursing into the indexes it links. */
function sidebarFor(indexFile, label, seen = new Set()) {
  seen.add(indexFile);
  const items = [{ label: 'Overview', link: siteUrl(indexFile).slice(BASE.length) }];
  for (const { label: l, file } of indexLinks(indexFile)) {
    if (!existsSync(file) || seen.has(file)) continue;
    if (file.endsWith('/index.md')) items.push(sidebarFor(file, l, seen));
    else {
      seen.add(file);
      items.push({ label: l, link: siteUrl(file)?.slice(BASE.length) });
    }
  }
  return { label, collapsed: true, items: items.filter((i) => i.link !== undefined || i.items) };
}

function main() {
  for (const g of GUIDES) rmSync(join(content, g.url), { recursive: true, force: true });
  const order = new Map();
  for (const g of GUIDES) {
    for (const f of walk(join(docs, g.dir)).filter((f) => f.endsWith('index.md'))) {
      indexLinks(f).forEach(({ file }, i) => order.set(file, i + 1));
      order.set(f, 0);
    }
  }
  // Code names and paths in inline code link to this commit's code, with hover cards.
  const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo }).toString().trim();
  const codeLinks = { index: buildIndex(repo), repo, github: GITHUB, sha };
  let pages = 0;
  for (const g of GUIDES) {
    for (const f of walk(join(docs, g.dir))) {
      const rel = relative(join(docs, g.dir), f);
      const out = join(content, g.url, rel);
      mkdirSync(dirname(out), { recursive: true });
      if (f.endsWith('.md')) {
        writeFileSync(out, convert(readFileSync(f, 'utf8'), f, order.get(f), codeLinks).text);
        pages++;
      } else if (!f.endsWith('.csv')) copyFileSync(f, out);
    }
  }
  const sidebar = GUIDES.map((g) => sidebarFor(join(docs, g.dir, 'index.md'), g.label));
  mkdirSync(generated, { recursive: true });
  writeFileSync(join(generated, 'sidebar.json'), JSON.stringify(sidebar, null, 2) + '\n');
  console.log(`sync: ${pages} pages`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
