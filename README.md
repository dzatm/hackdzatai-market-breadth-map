# HackDzatai — Market Breadth Map: See the Whole Market at a Glance

A data-visualisation angle on CoinMarketCap data for the Build with CMC API Hackathon (Data and Visualisation track), by team HackDzatai.

One tile per coin, sized by market cap (square-root scale so mid-caps stay readable), colored by 24h heat (strong-up / up / down / strong-down). Above the map, breadth bars show advancers vs total for 1h, 24h, 7d and 30d, plus global market cap and BTC/ETH dominance — the whole market state in one screen.

## Run
- Web: Netlify Function `netlify/functions/map.mjs` + `public/index.html`. Set `CMC_API_KEY` in Netlify env for live mode; without it the demo serves recorded CMC-shaped fixtures, labeled `demo-fixture`.
- API: `GET /api/map`
- Tests: `node tests/test_map.mjs` (4/4)

## CMC endpoints used
- `/v1/cryptocurrency/listings/latest`
- `/v1/global-metrics/quotes/latest`

Evidence of a real API call: `cmc()` in `map.mjs` fetches `pro-api.coinmarketcap.com` with the `X-CMC_PRO_API_KEY` header; identical mapping path runs on fixtures in demo mode. No keys committed.

What the API made possible: listings + global metrics in two calls paint the full map. Where it got in the way: sector/category breakdowns need extra endpoints/tiers, so v1 maps by coin.

Not financial advice. DYOR.
