const { test } = require('node:test');
const assert = require('node:assert/strict');
const { prepareSnapshots } = require('../scripts/update-performance-snapshots.cjs');
const when = '2026-12-09T12:00:00Z';
const inputs = [
  { updated_at: when, sharpe_ratio: 3, sharpe_days: 2, days: [
    { date: '2026-12-07', daily_return_pct: 10, cumulative_return_pct: 10, complete: true },
    { date: '2026-12-08', daily_return_pct: 20, cumulative_return_pct: 30, complete: true },
    { date: '2026-12-09', daily_return_pct: -40, cumulative_return_pct: -10, complete: false },
  ] },
  { updated_at: when, live_since: '2026-12-07', sharpe_ratio: 4, sharpe_days: 2, average_daily_return_pct: 1.5, decision_latency_us: { p50: 111 }, max_drawdown_pct: 0 },
  { updated_at: when, data_through: '2026-12-08T00:00:00Z', live_since: '2026-12-07', venues: ['example'], sharpe_ratio: -0.5, sharpe_days: 2, markets_settled: 123, max_drawdown_pct: 20, curve: [
    { t: '2026-12-07T00:00:00Z', value: 0 }, { t: '2026-12-08T00:00:00Z', value: 50 }, { t: when, value: 50 },
  ] },
];
test('manual snapshots preserve calculation rules and publish only display fields', () => {
  const snapshots = Object.fromEntries(prepareSnapshots(inputs.map(value => ({ ...value, internal_url: 'https://private.invalid', secret: 'do-not-publish' }))));
  assert.equal(snapshots.chronallax.averageDailyReturn, 15);
  assert.equal(snapshots.chronallax.sharpeRatio, 3);
  assert.equal(snapshots.ballast.maxDrawdown, 0);
  assert.equal(snapshots.anachron.curve.length, 2);
  assert.equal(snapshots.anachron.curve.at(-1).y, 50);
  assert.equal(snapshots.anachron.sharpeRatio, -0.5);
  assert.ok(!/private.invalid|do-not-publish|internal_url|venues|cumulativeReturn|days/.test(JSON.stringify(snapshots)));
});
test('manual import rejects an invalid snapshot before preparing publication', () => {
  assert.throws(() => prepareSnapshots([inputs[0], { ...inputs[1], max_drawdown_pct: -1 }, inputs[2]]));
});
