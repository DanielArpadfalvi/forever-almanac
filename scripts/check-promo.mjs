// Post-build check of the promo rules (plan chapter 7): per page at most N addon cards,
// N affiliate boxes and N ad slots; every affiliate link must be rel="sponsored".
// Fails the build (exit 1) on a violation.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PROMO_LIMITS } from "../src/config.mjs";

const DIST = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html")) files.push(p);
  }
})(DIST);

const count = (html, re) => (html.match(re) || []).length;
let bad = 0;
for (const f of files) {
  const html = readFileSync(f, "utf8");
  const page = f.slice(DIST.length).replace(/\\/g, "/");
  const n = {
    addonCards: count(html, /data-promo="addon"/g),
    affiliate: count(html, /data-promo="affiliate"/g),
    ads: count(html, /data-promo="ad"/g),
  };
  for (const k of Object.keys(PROMO_LIMITS)) {
    if (n[k] > PROMO_LIMITS[k]) { console.error(`✗ ${page}: ${k}=${n[k]} > ${PROMO_LIMITS[k]}`); bad++; }
  }
  for (const m of html.matchAll(/<a\b[^>]*href="https:\/\/shop\.restedxp\.com[^"]*"[^>]*>/g)) {
    if (!/rel="[^"]*sponsored/.test(m[0])) { console.error(`✗ ${page}: affiliate link without rel="sponsored"`); bad++; }
  }
}
console.log(`promo check: ${files.length} pages, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
