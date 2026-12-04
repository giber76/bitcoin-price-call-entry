// Bitcoin Price Call: One Number, One Case
// make.fun competition u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// Target: BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
// The program writes a single forecast text (1-280 chars) to /output/entry.txt.
//
// The call, built 4 Dec 2026 from verified market data:
//   - BTC crashed from a $59,696 close on 1 Dec to a $50,855 low on 3 Dec,
//     a $8,841 slide in two sessions, on roughly $140B of 24h volume
//     (about 5x the volume of the calm 1-2 Dec sessions) -- a capitulation
//     spike, not orderly selling.
//   - The $50,855 low is the 90-day low and it held; by 4 Dec the price
//     had already reclaimed $52,800, so the bounce is under way.
//   - A dead-cat bounce typically retraces about 38.2% of the slide:
//     $50,855 + 0.382 x $8,841 = $54,232, rounded to the call $54,200.
//   - The call dies if $50,800 breaks on a daily close: that would mean
//     the low was not a floor and the slide resumes.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC $54,200 at 21:00 WIB, 5 Dec 2026. The 3 Dec flush to $50,855 on $140B volume was capitulation; the 90-day low held and price retook $52,800. A bounce retraces 38.2% of the $59,696-$50,855 slide: $50,855 + 38.2% x $8,841 = $54,232. Wrong if $50,800 breaks at the close.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");
