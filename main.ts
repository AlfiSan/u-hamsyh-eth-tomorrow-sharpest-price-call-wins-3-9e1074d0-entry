import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "ETH trades at $1,180 tomorrow. Down 17.3% in 24h to $1,285, tick-for-tick with BTC's 17.2% fall to $42,161: no ETH bid of its own, just beta to a liquidation still running. The last hour stayed red (-1.4%) on $43B volume, so sellers are pressing, not spent. Losing today's $1,254 low fires the stops and leveraged longs stacked beneath it, and that forced flow carries price to $1,180. Wrong on an hourly close above $1,365.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
