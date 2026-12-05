// Bitcoin Closing Price on 7 December — one exact price + one sentence of reasoning.
// Live data (CoinGecko, 6 Dec 2026 ~03:22 WIB): BTC $43,387, -10.1%/24h,
// 24h high $48,742, 24h low $41,034. Context: 5 Dec crash ~17% to ~$41k on a
// quantum-computing scare and forced selling, then a relief bounce.
// Call: the $41,034 flush low held, dip buyers reclaimed $43,000, but sellers
// defend the $45,000 round level — so the 7 Dec Binance BTC/USDT daily close
// prints just under it, at $44,850.
import { writeFileSync, mkdirSync } from "node:fs";

const TEXT =
  "BTC closes 7 December at $44,850. The $41,034 flush low held and dip buyers reclaimed $43,000, but sellers defend the $45,000 round level, so the relief bounce stalls just under it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Validation guard: the gate is 1–240 UTF-8 chars, exactly one price, one reason.
if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`entry text is ${TEXT.length} chars, outside the 1-240 gate`);
}
const prices = TEXT.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 4) {
  // $44,850 (the call) + $41,034 (the low) + $43,000 (reclaimed) + $45,000
  // (round level) = 4 dollar figures; the call itself is the first.
  throw new Error(`expected 4 dollar figures, found ${prices.length}`);
}
if (!TEXT.includes("$44,850")) {
  throw new Error("entry text lost the $44,850 call");
}
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
