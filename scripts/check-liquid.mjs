#!/usr/bin/env node
/**
 * Validate every theme Liquid file with Shopify's Liquid parser.
 * Unlike the HTML structure checker, this verifies Liquid tag markup too.
 * Shopify's parser may return a loosely typed node with `reason` instead of
 * throwing, so both paths must be checked.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import assert from 'node:assert/strict';
import { toLiquidAST, walk } from '@shopify/liquid-html-parser';

const ROOT = new URL('..', import.meta.url).pathname;

function diagnostics(source) {
  const failures = [];
  try {
    const ast = toLiquidAST(source, { mode: 'strict' });
    walk(ast, (node) => {
      if (node.reason || node.type === 'ErrorNode') {
        const offset = node.position?.start ?? 0;
        failures.push({ line: source.slice(0, offset).split('\n').length, message: node.reason || node.message || 'Invalid Liquid syntax' });
      }
    });
  } catch (error) {
    failures.push({ line: error.loc?.start?.line || 1, message: error.message });
  }
  return failures;
}

// Regression fixtures: parentheses around Boolean conditions are invalid,
// while a range and parentheses inside quoted text remain legal.
assert(diagnostics("{% if a == blank and (b contains 'x' or c contains 'y') %}{% endif %}").length > 0);
assert(diagnostics('{% if a == %}bad{% endif %}').length > 0);
assert.equal(diagnostics("{% if a == blank %}{% if b contains 'x' or c contains 'y' %}ok{% endif %}{% endif %}").length, 0);
assert.equal(diagnostics("{% for item in (1..6) %}{{ item }}{% endfor %}{% assign caption = '(test)' %}").length, 0);

function liquidFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? liquidFiles(file) : entry.isFile() && file.endsWith('.liquid') ? [file] : [];
  });
}

const files = ['layout', 'sections', 'snippets', 'templates'].flatMap((dir) => liquidFiles(join(ROOT, dir)));
const failures = [];
for (const file of files) {
  for (const issue of diagnostics(readFileSync(file, 'utf8'))) {
    failures.push(`${relative(ROOT, file)}:${issue.line}: ${issue.message}`);
  }
}
if (failures.length) {
  console.error(`✕ Liquid syntax errors (${failures.length}):\n  ${failures.join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log(`✓ Shopify Liquid syntax: ${files.length} files parsed`);
}
