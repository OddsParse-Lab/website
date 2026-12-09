// Manual, offline import only. Pass three locally downloaded JSON responses.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.join(__dirname, '..');
const specs = [
  ['chronallax', 'arb-profit', 'parseArbProfit', ['averageDailyReturn', 'sharpeRatio', 'startDate', 'updatedAt']],
  ['ballast', 'ballast-stats', 'parseBallastStats', ['averageDailyReturn', 'sharpeRatio', 'decisionLatency', 'maxDrawdown', 'liveSince', 'updatedAt']],
  ['anachron', 'anachron-stats', 'parseAnachronStats', ['curve', 'maxDrawdown', 'sharpeRatio', 'marketsSettled']],
];
function prepareSnapshots(inputs) {
  return specs.map(([name, module, parser, keys], index) => {
    const context = { exports: {} };
    vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(root, 'lib', module + '.ts'), 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText, context);
    const parsed = context.exports[parser](inputs[index]);
    // Never publish whole responses: only the fields currently rendered on the site.
    return [name, Object.fromEntries(keys.map(key => [key, parsed[key]]))];
  });
}
module.exports = { prepareSnapshots };
if (require.main === module) {
  const files = process.argv.slice(2);
  if (files.length !== 3) throw new Error('Usage: node scripts/update-performance-snapshots.cjs <chronallax.json> <ballast.json> <anachron.json>');
  // Validate all three before changing any snapshot; network access is intentionally absent.
  const snapshots = prepareSnapshots(files.map(file => JSON.parse(fs.readFileSync(file, 'utf8'))));
  const directory = path.join(root, 'data/performance');
  fs.mkdirSync(directory, { recursive: true });
  for (const [name, data] of snapshots) {
    fs.writeFileSync(path.join(directory, name + '.json'), JSON.stringify(data, null, 2) + '\n');
    console.log('Updated ' + name + ' snapshot');
  }
}
