# DealProof — Real Black Friday 2026 deals, checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/IqbalRebel21/musecloe-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/IqbalRebel21/musecloe-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

63 real Black Friday 2026 deals, each checked against a named source on 27 Nov 2026. Real cuts only — no inflated compare-at prices.

## What it is

A static deal finder. Search, filter by category / store / minimum discount / verdict, sort by biggest discount, biggest saving, deal score, or lowest price. A "Same product, two prices" section compares the same item across stores. Every deal card shows the sale price, usual price, discount, saving, a deal score, a verdict, the evidence, the check time, and a link to the store. Clicking a card opens a detail page with the full reasoning.

## How deals are checked

- A deal only lists when the source shows **both** a sale price and a usual price. The discount is computed from those two numbers, never typed in.
- **TRUE LOW** — the source called it a record or all-time low.
- **STRONG** — a cut of 35% or more, or $200+ saved.
- **SOLID** — a real 15–34% cut.
- **ROUTINE** — a small cut, and we say so. Two "routine" deals are listed on purpose: the Nintendo Switch 2 bundle (9% off) and the MacBook Neo (14% off).
- Sources: BeeBulletin, GameGavel, Good Housekeeping, Popular Science, Houston News Network, TradingView / Benzinga, and Passion for Savings — all read 27 Nov 2026. 83% of Black Friday prices are no cheaper than outside the sale; this page filters them out.

## Run it

```bash
node serve.ts   # then open http://localhost:8080
```

## Hand in

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This entry was built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).
