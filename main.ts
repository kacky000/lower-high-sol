import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const LIMIT = 300;

const call =
  "SOL closes Dec 5 at $64.50 (range $63.20-$65.80): the Dec 3 flush to $63.20 on 3x volume bounced only to a $69.10 lower high and is fading under the broken $70 floor, so sellers press for a retest of the low. Invalidation: any hourly close above $69.10.";

if ([...call].length > LIMIT) throw new Error(`too long: ${[...call].length}`);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "entry.txt"), call);
