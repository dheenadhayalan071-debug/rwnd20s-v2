#!/usr/bin/env node
/**
 * scripts/check-css.mjs
 * Fails if assets/tailwind.css is not what `tailwind.config.js` + the markup
 * would produce. Run: npm run check:css
 *
 * Compares *normalised* CSS (comments and insignificant whitespace stripped)
 * rather than raw bytes: Tailwind's minifier may move its banner comment to a
 * new line between patch releases, and a formatting-only difference must not
 * fail the build. A genuinely missing utility still fails.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const COMMITTED = join(ROOT, 'assets/tailwind.css');

function normalise(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>])\s*/g, '$1')
    .trim();
}

const dir = mkdtempSync(join(tmpdir(), 'rwnd-tw-'));
const built = join(dir, 'tailwind.css');
try {
  execFileSync(
    process.execPath,
    [join(ROOT, 'node_modules/tailwindcss/lib/cli.js'), '-c', 'tailwind.config.js', '-i', 'input.css', '-o', built, '--minify'],
    { cwd: ROOT, stdio: 'pipe' }
  );

  const want = normalise(readFileSync(built, 'utf8'));
  const got = normalise(readFileSync(COMMITTED, 'utf8'));

  if (want === got) {
    console.log('✓ assets/tailwind.css matches tailwind.config.js + markup');
    process.exit(0);
  }

  // Report which selectors differ, not a 40 KB blob.
  const rules = (css) => new Set(css.split('}').map((r) => r.split('{')[0].trim()).filter(Boolean));
  const wantR = rules(want);
  const gotR = rules(got);
  const missing = [...wantR].filter((r) => !gotR.has(r));
  const extra = [...gotR].filter((r) => !wantR.has(r));

  console.error('✕ assets/tailwind.css is stale — run `npm run build:css` and commit it.\n');
  if (missing.length) {
    console.error(`  missing ${missing.length} selector(s) that the markup needs:`);
    for (const s of missing.slice(0, 25)) console.error('    ' + s);
    if (missing.length > 25) console.error(`    … and ${missing.length - 25} more`);
  }
  if (extra.length) {
    console.error(`\n  ${extra.length} selector(s) present but no longer used:`);
    for (const s of extra.slice(0, 25)) console.error('    ' + s);
    if (extra.length > 25) console.error(`    … and ${extra.length - 25} more`);
  }
  process.exit(1);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
