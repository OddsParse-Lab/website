# Published performance snapshots

These JSON files contain only the values displayed on the public strategy pages. They are bundled into the static website. There is no browser polling, build-time network request, proxy, or runtime connection to trading infrastructure.

To update manually:

1. Obtain the three current responses outside this repository and save them as temporary local JSON files. Never commit raw responses, credentials, or service URLs.
2. Run `node scripts/update-performance-snapshots.cjs <chronallax-response.json> <ballast-response.json> <anachron-response.json>`.
3. Review the JSON diff. Existing parsers preserve completed-day averaging, reported Sharpe and drawdown, and the published curve cutoff. Only display fields are copied.
4. Run `npm test`, `npm run build`, and `npm run test:seo`, then preview the strategy pages.
5. Publish only when the user authorizes it. Builds validate the exported HTML, scripts, and other text assets for trading-service references.

Source `updated_at` values are retained as snapshot timestamps. Strategy status (Live/Paused) describes trading activity, not automatic website refreshes. Anachron's paused-period note and chart presentation remain unchanged.
