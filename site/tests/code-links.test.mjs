import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildIndex } from '../scripts/code-index.mjs';
import { linkCode } from '../scripts/code-links.mjs';

// A small source tree, so the tests control every declaration.
const repo = mkdtempSync(join(tmpdir(), 'code-links-'));
mkdirSync(join(repo, 'Source'));
writeFileSync(
  join(repo, 'Source/thing.h'),
  [
    '/**',
    ' * @file thing.h',
    ' *',
    ' * Things and how they hit.',
    ' */',
    'enum class ThingMode : uint8_t {',
    '\tStand,',
    '\tTHING_RUN,',
    '};',
    '/** @brief Hit a thing. */',
    'bool HitThing(Thing &thing, int damage);',
    'extern int ThingCount;',
    'struct Player {',
    '\tint level;',
    '};',
    'void Release();',
    '',
  ].join('\n'),
);
writeFileSync(join(repo, 'Source/a.cpp'), 'static void Helper(int x)\n{\n}\n');
writeFileSync(join(repo, 'Source/b.cpp'), 'static void Helper(int y)\n{\n}\n');

const ctx = { index: buildIndex(repo), repo, github: 'https://github.com/o/r', sha: '0123456789abcdef' };
const link = (md, extra = {}) => linkCode(md, { ...ctx, ...extra });

test('a function name links to its declaration, with the comment above it', () => {
  const out = link('Read `HitThing` first.');
  assert.match(out, /<a class="dx-sym" href="https:\/\/github.com\/o\/r\/blob\/0123456789abcdef\/Source\/thing.h#L11"/);
  assert.match(out, /data-decl="bool HitThing\(Thing &amp;thing, int damage\)"/);
  assert.match(out, /data-doc="Hit a thing\."/);
  assert.match(out, /<code>HitThing<\/code><\/a> first\./);
});

test('a path links to the file at the commit, with its @file summary', () => {
  const out = link('See `Source/thing.h`.');
  assert.match(out, /href="https:\/\/github.com\/o\/r\/blob\/0123456789abcdef\/Source\/thing.h"/);
  assert.match(out, /data-doc="Things and how they hit\."/);
});

test('types, globals and capitalised enum values link; struct members do not', () => {
  assert.match(link('`ThingMode`'), /dx-sym/);
  assert.match(link('`ThingCount`'), /dx-sym/);
  assert.match(link('`THING_RUN`'), /dx-sym/);
  assert.doesNotMatch(link('`Stand`'), /dx-sym/);
  assert.doesNotMatch(link('`level`'), /dx-sym/);
});

test('a capitalised word links only when it names a type', () => {
  assert.match(link('`Player`'), /dx-sym/);
  assert.doesNotMatch(link('`Release`'), /dx-sym/);
});

test('a name defined in two sources and no header stays plain', () => {
  assert.doesNotMatch(link('`Helper`'), /dx-sym/);
});

test('code in link text, headings and fences, and unknown names, stay plain', () => {
  for (const md of ['[`HitThing`](x.md)', '## `HitThing`', '```\n`HitThing`\n```', '`NoSuchThing`', '`Source/missing.cpp`']) {
    assert.equal(link(md), md);
  }
});

test('with names off, only paths link', () => {
  assert.doesNotMatch(link('`HitThing`', { names: false }), /dx-sym/);
  assert.match(link('`Source/thing.h`', { names: false }), /dx-sym/);
});
