const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, '../out');
const prohibited = /echo\.oddsparse\.trade|\/api\/(?:arb-profit|ballast-stats|anachron-stats)/i;
function scan(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) scan(file);
    else if (/\.(?:html|js|json|txt|xml|map|css)$/i.test(entry.name)) {
      assert.ok(!prohibited.test(fs.readFileSync(file, 'utf8')), 'Trading service reference in public export: ' + path.relative(output, file));
    }
  }
}
scan(output);
const html = fs.readFileSync(path.join(output, 'strategies/index.html'), 'utf8');
assert.ok(!/Fetching live|Loading performance data|Retrying automatically/.test(html));
console.log('PASS public export contains snapshots without trading service references');
