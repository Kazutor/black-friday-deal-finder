# DealSift — Black Friday 2026 deals, checked by hand

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Kazutor/black-friday-deal-finder/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Kazutor/black-friday-deal-finder/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

**93 real Black Friday / Cyber Monday 2026 deals at 10 stores** — Amazon, Best Buy, Walmart, Target, Costco, Apple, Paramount+, Dell, HP and Lenovo — across TVs, laptops, Apple & wearables, phones & wearables, audio, gaming, smart home, kitchen & home, toys and streaming. Total savings: **$21,214**.

v2 (28 Nov 2026): 40 new deals checked live today, 12 carried-over deals re-checked today at the same price, and 2 prices corrected (MacBook Air 13″ M5 at Amazon $989 → $999, MacBook Pro 14″ M6 $1,779 → $1,749). 52 of the 93 deals carry a 28 Nov check date. Every deal was found and its price read on Black Friday week, 20–28 November 2026, at the named store or in a deals source that names the store (Best Buy's Black Friday release, 9to5Toys' Amazon coverage, Tom's Guide, Digital Citizen's Walmart roundup, TradingView / Benzinga, Costco's own Black Friday page, and for the new deals PC Guide's live tracker, Mashable, WIRED, TechSpot, DealNews, BuyVia and Lenovo's doorbuster page). Each card shows when its price was checked and the source that showed it, and the discount is always worked out from the two prices shown, so it adds up.

Each deal also carries an honest verdict — **New low** (20), **Strong price** (68) or **Routine deal** (5) — with the evidence for it: all-time lows called out by the source, deep cuts that clear Adobe's forecast peak, and modest cuts flagged as routine, including the MacBook Air whose list price Apple raised in June 2026 before cutting it.

## What the finder does

- **Search** across products, stores and categories
- **Filters** by category, store and minimum discount, plus a new-lows-only toggle
- **Sorting**: best deals first (verdict, then discount, then saving), biggest discount %, biggest saving $, lowest price
- **Same product, different stores**: AirPods Pro 3 at 4 stores, MacBook Air M5 at 2, Apple Watch Series 12 at 3, Apple Watch SE 3 at 2, Bose QuietComfort (2nd Gen) at 2 and Sonos Arc Ultra at 2 — every card shows all stores' prices, cheapest first
- Works entirely offline: static files under `app/`, no network requests, no build step, phone-friendly layout

## Run it

```sh
node serve.mjs        # serves app/ at http://localhost:8080
```

Hand the entry in (writes `app/`, `screenshots/` and `dossier.json` to `/output`, or `MAKEFUN_OUTPUT_DIR` outside the grader):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell: masthead, stats, controls, deal grid, method note
- `app/style.css` — all styling (system fonts only)
- `app/deals.js` — the 93 checked deals, with store, prices, verdict, check date and source
- `app/filters.js` — search / filter / sort rules and the discount math
- `app/render.js` — deal cards, stats strip, category chips
- `app/compare.js` — same-product-across-stores comparison
- `app/main.js` — bootstrap, hash state, control wiring
- `main.ts` — entry point: copies `app/` + `screenshots/` and writes `dossier.json`
- `screenshots/` — 4 screenshots of the site running (desktop overview, filtered view, phone view, search view)

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/c/black-friday-deal-finder-01) as `@wenjon`. Prices move during the sale — check the store link before buying.
