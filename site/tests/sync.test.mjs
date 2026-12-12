import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { rewriteTarget, convert, siteUrl } from '../scripts/sync.mjs';

const docs = resolve(fileURLToPath(new URL('../../docs/', import.meta.url)));
const shard = resolve(docs, 'client/settings/index.md');

test('a link to another shard becomes a site URL, keeping its anchor', () => {
  assert.equal(rewriteTarget('../multiplayer.md#zerotier', shard), '/DevilutionX/players/multiplayer/#zerotier');
  assert.equal(rewriteTarget('../../developer/index.md', shard), '/DevilutionX/contributors/');
});

test('a link to a repository file becomes a GitHub link', () => {
  assert.match(rewriteTarget('../../../Source/options.cpp', shard), /\/blob\/master\/Source\/options\.cpp$/);
});

test('absolute, external and same-page links are left alone', () => {
  for (const t of ['https://example.com/a.md', '#keys', '/DevilutionX/credits/']) assert.equal(rewriteTarget(t, shard), t);
});

test('a shard outside the guides has no site URL', () => {
  assert.equal(siteUrl(resolve(docs, 'building.md')), null);
});

test('convert takes the title from the heading and rewrites links outside code fences only', () => {
  const { title, text } = convert('# My `page`\n\nSee [x](../command-line.md).\n\n```\n[y](../command-line.md)\n```\n', shard, 3);
  assert.equal(title, 'My `page`');
  assert.match(text, /^---\ntitle: "My page"\n/);
  assert.match(text, /order: 3/);
  assert.match(text, /\[x\]\(\/DevilutionX\/players\/command-line\/\)/);
  assert.match(text, /```\n\[y\]\(\.\.\/command-line\.md\)\n```/);
});

test('a mermaid fence becomes a diagram block, escaped, with no blank lines', () => {
  const { text } = convert('# T\n\n```mermaid\nflowchart TD\n\n  A["a<br/>b"] --> B\n```\n\nAfter.\n', shard);
  assert.match(text, /<figure class="dx-diagram"><pre class="mermaid">flowchart TD\n  A\["a&lt;br\/&gt;b"\] --&gt; B<\/pre><\/figure>\n\nAfter\./);
  assert.doesNotMatch(text, /```mermaid/);
});
