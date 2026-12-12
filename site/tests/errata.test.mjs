import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, validate, render } from '../scripts/errata.mjs';

const header = 'category,where,anchor,was,now,source,pr,commit,checked,quote,verdict,confidence,earlier';
const sha = 'a'.repeat(40);

test('parseCsv handles quoted commas, quotes and newlines', () => {
  assert.deepEqual(parseCsv('a,"b, ""c""",d\n"e\nf",g,h\n'), [['a', 'b, "c"', 'd'], ['e\nf', 'g', 'h']]);
});

test('a complete original-error row passes', () => {
  const rows = parseCsv(`${header}\noriginal-error,docs/debug.md,,was,now,src,1,${sha},file:1,quote,matches,high,earlier\n`);
  assert.deepEqual(validate(rows), []);
});

test('a short SHA, a missing file and a non-matching verdict are refused', () => {
  const rows = parseCsv(`${header}\noriginal-error,docs/nope.md,,was,now,src,1,abc123,file:1,quote,disagrees,high,earlier\n`);
  const errors = validate(rows).join('\n');
  assert.match(errors, /full 40-character SHA/);
  assert.match(errors, /must name a file/);
  assert.match(errors, /verdict must be "matches"/);
});

test('render groups rows by category and escapes pipes', () => {
  const rows = parseCsv(`${header}\noriginal-error,docs/debug.md,,a | b,now,src,1,${sha},file:1,quote,matches,high,earlier\n`);
  const md = render(rows);
  assert.match(md, /## original-error/);
  assert.match(md, /a \\\| b/);
});
