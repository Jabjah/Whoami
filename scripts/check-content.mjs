#!/usr/bin/env node
/**
 * Content guard: scans src/ and dist/ for text that must never ship.
 *
 *   - a dollar sign followed by a digit (real money figures; use $XXM+ / $XXXM placeholders)
 *   - the word "lorem"
 *   - any extra terms in BANNED_TERMS (comma-separated, case-insensitive)
 *
 * Usage: BANNED_TERMS="term one,term two" npm run check:content
 * Exits 1 on any hit. Run `npm run build` first so dist/ is checked too.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.html', '.json', '.svg', '.txt', '.md', '.map']);

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const extra = (process.env.BANNED_TERMS ?? '')
  .split(',')
  .map((t) => t.trim())
  .filter(Boolean);

const rules = [
  { name: 'dollar amount', re: /\$\d/g },
  { name: 'lorem', re: /lorem/gi },
  ...extra.map((term) => ({ name: `banned term "${term}"`, re: new RegExp(escape(term), 'gi') })),
];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (TEXT_EXT.has(extname(entry))) out.push(full);
  }
  return out;
}

const hits = [];
const srcFiles = walk(join(root, 'src'));
const distFiles = walk(join(root, 'dist'));

for (const file of [...srcFiles, ...distFiles]) {
  const text = readFileSync(file, 'utf8');
  for (const rule of rules) {
    rule.re.lastIndex = 0;
    let m;
    while ((m = rule.re.exec(text))) {
      const line = text.slice(0, m.index).split('\n').length;
      const snippet = text.slice(Math.max(0, m.index - 30), m.index + 30).replace(/\s+/g, ' ');
      hits.push(`${relative(root, file)}:${line}  [${rule.name}]  …${snippet}…`);
    }
  }
}

if (!distFiles.length) console.warn('check:content: dist/ not found — run `npm run build` first to scan the built output.');

if (hits.length) {
  console.error(`check:content FAILED (${hits.length} hit${hits.length === 1 ? '' : 's'}):`);
  for (const h of hits) console.error('  ' + h);
  process.exit(1);
}
console.log(`check:content passed (${srcFiles.length} src + ${distFiles.length} dist files, ${rules.length} rules).`);
