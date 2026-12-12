// An index of the names the C++ code declares, for the hover cards on code names in the docs
// (scripts/sync.mjs links them, src/components/code-hints.js shows the cards). One pass over
// Source/ finds, for each name, its best declaration: a type, a function, a global variable or
// constant, a macro, or an enum value. For each it keeps the declaration line, the doc comment
// above it, and the file and line. Regular expressions, not a C++ parser: a name it misses stays
// plain text, which is the safe failure.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const STATEMENT = /^(return|if|else|while|for|switch|case|do|goto|delete|new|throw|co_return|using namespace)\b/;
const KINDS = { type: 0, function: 1, variable: 2, macro: 3, constant: 4 };

const PATTERNS = [
  // enum class Foo, struct Foo, class Foo, union Foo, using Foo = ...
  { kind: 'type', re: /^\s*(?:template\s*<[^>]*>\s*)?(?:enum(?:\s+class|\s+struct)?|struct|class|union)\s+(?:DVL_API_FOR_TEST\s+)?([A-Za-z_]\w*)\b(?!\s*;)/ },
  { kind: 'type', re: /^\s*using\s+([A-Za-z_]\w*)\s*=/ },
  { kind: 'macro', re: /^\s*#\s*define\s+([A-Za-z_]\w*)/ },
  { kind: 'constant', re: /^\s*(?:inline\s+)?(?:static\s+)?constexpr\s+[^=(]*?\b([A-Za-z_]\w*)\s*(?:=|\{|\[)/ },
  // Globals at the top level: extern declarations, or definitions starting in column 0.
  { kind: 'variable', re: /^extern\s+(?:DVL_API_FOR_TEST\s+)?[\w:<>,\s*&]+?\b([A-Za-z_]\w*)\s*(?:\[[^\]]*\]\s*)*;/ },
  // Functions: a return type, then the name and its parameters, not a statement or a call.
  { kind: 'function', re: /^\s*(?:(?:static|inline|virtual|explicit|constexpr|friend|extern|DVL_API_FOR_TEST|\[\[nodiscard\]\]|\[\[maybe_unused\]\])\s+)*[\w:<>,*&\s]*?[\w>*&]\s+[*&]*(?:[A-Za-z_]\w*::)?([A-Za-z_]\w*)\s*\(/ },
];

/** The doc comment that ends just above line i, as one plain sentence, or ''. */
function docComment(lines, i) {
  let j = i - 1;
  while (j >= 0 && lines[j].trim() === '') j--;
  if (j < 0) return '';
  const end = lines[j].trim();
  const out = [];
  if (end.startsWith('///') || end.startsWith('//')) {
    while (j >= 0 && lines[j].trim().startsWith('//')) out.unshift(lines[j--].trim().replace(/^\/\/\/?\s?/, ''));
  } else if (end.endsWith('*/')) {
    while (j >= 0) {
      const t = lines[j].trim();
      out.unshift(t.replace(/^\/\*\*?\s?/, '').replace(/\*\/$/, '').replace(/^\*\s?/, '').trim());
      if (t.startsWith('/*')) break;
      j--;
    }
  } else return '';
  const text = out
    .filter((l) => l && !/^@(param|return|tparam|see|file)\b/.test(l))
    .join(' ')
    .replace(/@brief\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (/^(BUGFIX|TODO|FIXME|clang-format|NOLINT)/.test(text)) return '';
  return text.length > 240 ? `${text.slice(0, 237).replace(/\s+\S*$/, '')}…` : text;
}

/** The declaration starting at line i, joined across lines until its parameters close. */
function declaration(lines, i) {
  let text = lines[i].trim();
  let depth = (text.match(/\(/g) || []).length - (text.match(/\)/g) || []).length;
  for (let k = i + 1; depth > 0 && k < Math.min(lines.length, i + 8); k++) {
    const t = lines[k].trim();
    text += ` ${t}`;
    depth += (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
  }
  text = text.replace(/\s*\{.*$/, '').replace(/\s*;\s*$/, '').replace(/\s+/g, ' ');
  return text.length > 200 ? `${text.slice(0, 197)}…` : text;
}

function* sourceFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* sourceFiles(p);
    else if (/\.(h|hpp|cpp)$/.test(name)) yield p;
  }
}

/**
 * Indexes Source/ under repo. Headers win over sources, and a type over a function over a
 * variable, so a name gets its most useful declaration.
 */
export function buildIndex(repo) {
  const index = new Map();
  const rank = (e) => KINDS[e.kind] * 2 + (e.file.endsWith('.cpp') ? 1 : 0);
  for (const abs of sourceFiles(join(repo, 'Source'))) {
    const file = relative(repo, abs).split('\\').join('/');
    const lines = readFileSync(abs, 'utf8').replace(/\r\n/g, '\n').split('\n');
    let inEnum = false;
    lines.forEach((line, i) => {
      const t = line.trim();
      if (/^\s*enum\b/.test(line)) inEnum = true;
      if (inEnum && t.startsWith('}')) inEnum = false;
      if (t.startsWith('//') || t.startsWith('*') || t.startsWith('/*') || STATEMENT.test(t)) return;
      const found = [];
      if (inEnum && !/^\s*enum\b/.test(line)) {
        const m = /^\s*([A-Za-z_]\w*)\s*(?:=[^,]*)?,?\s*(?:\/\/.*|\/\*.*)?$/.exec(line);
        if (m) found.push({ name: m[1], kind: 'constant' });
      } else {
        for (const { kind, re } of PATTERNS) {
          const m = re.exec(line);
          if (m) {
            found.push({ name: m[1], kind });
            break;
          }
        }
      }
      for (const { name, kind } of found) {
        if (kind === 'function' && /=/.test(line.split('(')[0])) continue;
        const entry = { name, kind, file, line: i + 1, decl: declaration(lines, i), doc: docComment(lines, i) };
        const old = index.get(name);
        if (!old || rank(entry) < rank(old)) index.set(name, { ...entry, files: new Set([file]) });
        else if (rank(entry) === rank(old)) {
          old.files.add(file);
          if (!old.doc && entry.doc) Object.assign(old, entry);
        }
      }
    });
  }
  // A name defined in several sources, and declared in no header, is several different things
  // (static helpers of the same name): leave it plain rather than pick one.
  for (const [name, e] of index) {
    if (e.files.size > 1 && e.file.endsWith('.cpp')) index.delete(name);
    else delete e.files;
  }
  return index;
}

/** The @file comment of a source file, as one sentence, or ''. */
export function fileSummary(abs) {
  try {
    const head = readFileSync(abs, 'utf8').slice(0, 2000).replace(/\r\n/g, '\n');
    const m = /@file[^\n]*\n((?:\s*\*[^\n]*\n)+)/.exec(head);
    if (!m) return '';
    return m[1]
      .split('\n')
      .map((l) => l.replace(/^\s*\*\/?\s?/, '').trim())
      .filter(Boolean)
      .join(' ')
      .replace(/\*\/$/, '')
      .trim();
  } catch {
    return '';
  }
}
