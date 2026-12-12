// Checks that every internal link and anchor in the built site resolves.
// Usage (in site/, after npm run build): node scripts/check-links.mjs
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const BASE = '/DevilutionX';
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const pages = walk(dist).filter((f) => f.endsWith('.html'));
const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const broken = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    if (!href.startsWith(BASE + '/') && !href.startsWith('#')) continue;
    const [path, hash] = href.split('#');
    let target = page;
    if (path) {
      const rel = decodeURIComponent(path.slice(BASE.length));
      target = join(dist, rel, rel.endsWith('/') || !rel.includes('.') ? 'index.html' : '');
      if (!existsSync(target)) { broken.push(`${page.slice(dist.length)}: ${href}`); continue; }
    }
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) broken.push(`${page.slice(dist.length)}: ${href} (no such anchor)`);
  }
}
if (broken.length) { console.error(broken.join('\n')); console.error(`${broken.length} broken links`); process.exit(1); }
console.log(`links: ${pages.length} pages, no broken internal links`);
