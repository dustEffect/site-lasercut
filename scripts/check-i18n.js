#!/usr/bin/env node
// Fails when the PT/EN dictionaries (js/i18n.js) disagree, or when a
// data-i18n / data-i18n-alt key used in index.html is missing from either
// language. Run locally: node scripts/check-i18n.js (CI runs it on every push).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const sandbox = {};
vm.runInNewContext(fs.readFileSync(path.join(root, 'js/i18n.js'), 'utf8') + '\nthis.I18N = I18N;', sandbox);
const { pt, en } = sandbox.I18N;
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const used = new Set([...html.matchAll(/data-i18n(?:-alt)?="([^"]+)"/g)].map((m) => m[1]));
const problems = [];
for (const [name, dict] of [['pt', pt], ['en', en]]) {
  for (const key of used) if (!(key in dict)) problems.push(`index.html uses "${key}" but ${name} lacks it`);
}
for (const key of Object.keys(pt)) if (!(key in en)) problems.push(`"${key}" is in pt only`);
for (const key of Object.keys(en)) if (!(key in pt)) problems.push(`"${key}" is in en only`);

if (problems.length) {
  console.error('check-i18n: dictionaries out of sync:\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log(`check-i18n: OK (${Object.keys(pt).length} keys)`);
