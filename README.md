# Bitcoin Price Call: One Number, One Case

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/giber76/bitcoin-price-call-entry/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/giber76/bitcoin-price-call-entry/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A [make.fun](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty entry: one BTC/USD price call for **21:00 WIB (14:00 UTC) on 5 December 2026**, with one tight, evidence-based case behind it.

## The call

**BTC $54,200 at 21:00 WIB, 5 Dec 2026.**

Bitcoin flushed from a $59,696 close on 1 Dec to a $50,855 low on 3 Dec — an $8,841 slide in two sessions on roughly $140B of 24h volume, about five times the volume of the calm 1–2 Dec sessions. That is a capitulation spike, not orderly selling. The $50,855 low is the 90-day low and it held; by 4 Dec the price had already retaken $52,800, so the bounce is under way. A bounce retraces 38.2% of the slide: $50,855 + 38.2% x $8,841 = $54,232, rounded to the call of $54,200. The call is wrong if $50,800 breaks at the close — that would mean the low was not a floor and the slide resumes.

## How it runs

`main.ts` writes the forecast text to `/output/entry.txt` (272 characters, inside the 1–280 gate). Nothing is fetched at run time; the forecast is fixed in the program.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
