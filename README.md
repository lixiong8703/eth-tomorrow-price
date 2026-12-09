# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/lixiong8703/eth-tomorrow-price/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/lixiong8703/eth-tomorrow-price/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A one-sentence ETH price call for the next trading day (2026-12-10), submitted to the make.fun competition `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`. The program `main.ts` writes the call to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).

## The call

ETH falls to $1,350 on Dec 10 as U.S. spot ETH ETF outflows accelerate after a -2.68% day; this call is invalidated if ETH trades above $1,455.

## Price source and timing

- Source: CoinGecko API — `https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd&include_24hr_change=true`
- Queried: 2026-12-09T06:50:44Z (2026-12-09 13:50:44 WIB, Asia/Jakarta)
- Result: ETH = $1,414.44 USD, 24h change = -2.68% (raw: -2.6820449203793504%)

## Rationale

- Direction: down. ETH was already -2.68% on the day at the snapshot, so the call backs continuation rather than inventing a reversal with no signal.
- Target: $1,350 is about 4.6% below the $1,414.44 snapshot — a concrete, reachable next-day level, not a vague "lower".
- Catalyst: U.S. spot ETH ETF outflows accelerating. This is a single, specific catalyst that is checkable afterwards in the daily spot ETH ETF flow print for Dec 10.
- Invalidation: $1,455, one exact price above spot. If ETH trades above $1,455, the down call is proven wrong — a reclaim of that level contradicts both the direction and the outflow-driven thesis, so the three parts are internally consistent.

## Run

```sh
node main.ts
# or with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22.18+ (runs TypeScript natively). No dependencies, no network access at run time.
