// Daily news digest drafter (plan chapter 4). Steps:
//   1. pick unused, relevant feed items from data/feed-items.json (fetch-feeds.mjs fills it)
//   2. draft the digest with Claude (only from the given items; every bullet cites its URLs)
//   3. separate fact-check pass: every claim must be supported by the cited item text; unsupported claims are dropped
//   4. local copy check: no 8-word sequence may be copied from a source excerpt
//   5. write src/content/posts/<date>-daily.md with draft: true + a report in data/
// A human approves by reviewing the PR, setting `draft: false` and `reviewed_on`. Nothing is published here.
//
// Usage: node scripts/draft-digest.mjs [--dry-run] [--date YYYY-MM-DD]
// Credentials: ANTHROPIC_API_KEY (GitHub Actions secret) or a local `ant auth login` profile.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const MODEL = "claude-opus-5-5";
const MAX_ITEMS = 12;
const root = new URL("..", import.meta.url);
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const date = args.includes("--date") ? args[args.indexOf("--date") + 1] : new Date().toISOString().slice(0, 10);

const storePath = new URL("data/feed-items.json", root);
if (!existsSync(storePath)) { console.error("No data/feed-items.json. Run `npm run feeds` first."); process.exit(1); }
const store = JSON.parse(readFileSync(storePath, "utf8"));
const postPath = new URL(`src/content/posts/${date}-daily.md`, root);
if (existsSync(postPath)) { console.log(`Digest for ${date} already exists, nothing to do.`); process.exit(0); }

const items = store.items
  .filter((i) => !i.used && Date.now() - Date.parse(i.published) < 36 * 3600e3)
  .sort((a, b) => (a.tier === "official" ? -1 : 1) - (b.tier === "official" ? -1 : 1) || Date.parse(b.published) - Date.parse(a.published))
  .slice(0, MAX_ITEMS);
if (items.length === 0) { console.log("No new items in the last 36 hours, no digest today."); process.exit(0); }

const sourceBlock = items.map((i, n) =>
  `<item n="${n + 1}" tier="${i.tier}" source="${i.source}" url="${i.url}" published="${i.published}">\n<title>${i.title}</title>\n<excerpt>${i.excerpt}</excerpt>\n</item>`).join("\n");

// Frozen system prompt (no dates or per-run data, so it stays cacheable).
const SYSTEM = `You write the short daily news digest for Forever Almanac, a fan site for the game "WoW: Forever" (a permanent, reworked 1-60 version of World of Warcraft, launched November 2026).

Rules:
- Use ONLY the facts in the <item> blocks you are given. Do not add facts from memory. In particular, never fill gaps with information from World of Warcraft Classic or the original 2004 game: WoW: Forever reworked zones, quests and encounters, so older data is often wrong.
- Pick the 3 to 5 items most useful to WoW: Forever players. Skip items that are not about WoW: Forever.
- For each, write a bold headline of at most 10 words and one or two plain sentences in your own words. Never copy a phrase of more than 6 words from an excerpt.
- After each summary, cite the item URL(s) you used as markdown links. Items with tier="community" are reports by other sites: attribute them ("Wowhead reports that ...").
- If an item is ambiguous, say what is unclear instead of guessing.
- Neutral, factual tone. No hype, no calls to buy anything, no links other than the item URLs.
- Output: a markdown bullet list only, no title, no intro, no closing paragraph.`;

if (dryRun) {
  console.log("=== SYSTEM ===\n" + SYSTEM + "\n\n=== ITEMS ===\n" + sourceBlock);
  console.log(`\n(dry run: ${items.length} item(s), no API call made)`);
  process.exit(0);
}

const client = new Anthropic();

// --- 2. Draft (server-side fallback on a policy refusal) ---
const draftRes = await client.beta.messages.create({
  model: MODEL,
  max_tokens: 16000,
  output_config: { effort: "medium" },
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
  system: SYSTEM,
  messages: [{ role: "user", content: `Today is ${date}. Write the digest from these items:\n\n${sourceBlock}` }],
});
if (draftRes.stop_reason === "refusal") { console.error("Draft refused:", draftRes.stop_details); process.exit(1); }
if (draftRes.stop_reason === "max_tokens") { console.error("Draft hit max_tokens, aborting."); process.exit(1); }
const draft = draftRes.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();

// --- 3. Fact check (separate call, structured output) ---
const Check = z.object({
  bullets: z.array(z.object({
    text: z.string().describe("The bullet as it should be published (corrected if needed)."),
    supported: z.boolean().describe("true only if every claim is supported by the cited item text"),
    cited_urls: z.array(z.string()),
    problem: z.string().describe("Empty if supported; otherwise what is not supported or copied."),
  })),
  title: z.string().describe("Digest title, max 70 characters, e.g. 'Forever Daily, Dec 9: raids are open'."),
  description: z.string().describe("One-sentence summary for the news list, max 180 characters."),
});
const checkRes = await client.messages.parse({
  model: MODEL,
  max_tokens: 16000,
  output_config: { effort: "high", format: zodOutputFormat(Check) },
  system: "You are a strict fact-checker. Compare each bullet of a news digest with the source items it cites. A claim is supported only if the cited item's title or excerpt states it. Claims taken from general WoW knowledge rather than the items are NOT supported. Fix wording that copies more than 6 consecutive words from an excerpt.",
  messages: [{ role: "user", content: `<sources>\n${sourceBlock}\n</sources>\n\n<digest>\n${draft}\n</digest>` }],
});
if (checkRes.stop_reason === "refusal" || !checkRes.parsed_output) { console.error("Fact check failed:", checkRes.stop_reason); process.exit(1); }
const check = checkRes.parsed_output;

// --- 4. Local copy check: any 8-word sequence shared with a source excerpt? ---
const words = (s) => s.toLowerCase().replace(/\[[^\]]*\]\([^)]*\)/g, " ").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
const grams = (w, n = 8) => new Set(w.slice(0, Math.max(0, w.length - n + 1)).map((_, i) => w.slice(i, i + n).join(" ")));
const srcGrams = new Set(items.flatMap((i) => [...grams(words(`${i.title} ${i.excerpt}`))]));
const known = new Set(items.map((i) => i.url));
const kept = [], dropped = [];
for (const b of check.bullets) {
  const copied = [...grams(words(b.text))].some((g) => srcGrams.has(g));
  const foreign = b.cited_urls.some((u) => !known.has(u));
  if (b.supported && !copied && !foreign && b.cited_urls.length) kept.push(b);
  else dropped.push({ ...b, copied, foreign });
}
if (kept.length === 0) { console.error("Every bullet failed the checks; no digest written. See report."); }

// --- 5. Write draft post + report ---
const usedUrls = [...new Set(kept.flatMap((b) => b.cited_urls))];
const yamlStr = (s) => JSON.stringify(s);
mkdirSync(new URL("data/", root), { recursive: true });
writeFileSync(new URL(`data/digest-report-${date}.json`, root), JSON.stringify({ date, model: draftRes.model, items: items.length, kept, dropped, usage: { draft: draftRes.usage, check: checkRes.usage } }, null, 2));
if (kept.length) {
  const md = `---
title: ${yamlStr(check.title.slice(0, 90))}
description: ${yamlStr(check.description.slice(0, 200))}
date: ${date}
kind: daily
authorship: ai-reviewed
draft: true   # reviewer: check every bullet against its source, then set draft: false and reviewed_on
# reviewed_on: ${date}
sources:
${usedUrls.map((u) => `  - ${u}`).join("\n")}
---

${kept.map((b) => b.text.trim().replace(/^[-*]\s*/, "- ")).join("\n")}
`;
  writeFileSync(postPath, md);
  for (const i of store.items) if (usedUrls.includes(i.url)) i.used = true;
  writeFileSync(storePath, JSON.stringify(store, null, 2));
  console.log(`Draft written: src/content/posts/${date}-daily.md (${kept.length} kept, ${dropped.length} dropped)`);
}
