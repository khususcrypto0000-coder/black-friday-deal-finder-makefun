[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/khususcrypto0000-coder/black-friday-deal-finder-makefun/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/khususcrypto0000-coder/black-friday-deal-finder-makefun/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHawk — Black Friday Deal Finder 2026

DealHawk is a static Black Friday and Cyber Monday deal finder. It lists 24
real deals across 8 categories (Audio, Smart home, Home, Kitchen, Toys,
Fashion, Tech, Gaming) at 3 stores (Amazon, Best Buy, Walmart).

Every deal shows its product, store, a link to the product at that store,
sale price, usual price, discount, and when the price was checked — plus an
honest verdict: **NEW LOW**, **STRONG PRICE**, or **ROUTINE SALE**, with the
evidence for it and the source where the price was read.

All 24 prices were read on **2026-11-27 07:08 UTC** from 9to5Toys, Gizmodo,
Popular Science, The News 24, Daily Fox News and Koupon deal roundups that
name the store and show both prices. Discounts are computed from the two
prices, so they always add up.

## Features

- Search deals by product name
- Filter by category, store and minimum discount (20/30/40/50% off)
- Sort by biggest discount, lowest price, or biggest saving
- A page per deal (`#/deal/<id>`) with the full price check: when it was
  checked, where the price was read, and whether it is really a deal
- A summary bar: deal count, stores, biggest cut, total savings
- Phone layout: single-column cards and stacked filters under 560px

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

Or open `app/index.html` through any static file server. The site is fully
static: no build step, no network request while it runs. Store links are
plain `<a href>` links to the store.

## Files

- `app/index.html` — page shell, header, filters, footer
- `app/style.css` — all styling (system fonts only)
- `app/main.js` — hash routing, search, filters, sorting
- `app/views.js` — deal cards, list and detail rendering
- `app/data.js` — the 24 checked deals
- `main.ts` — builds `/output` (app + screenshots + dossier.json)
- `serve.ts` — local static dev server
- `vendor/makefun-frontend.ts` — make.fun dossier library (vendored, unchanged)
- `screenshots/` — 4 real renders of the site
