// Fetches the enabled feeds from scripts/sources.json and merges new items into data/feed-items.json.
// Polite: generic bot User-Agent (no personal data), If-None-Match / If-Modified-Since, at most one
// request per source per `minHoursBetweenFetches`, no retries in a loop. Keeps title, link, date and a
// <=300-char excerpt only (for the agent's own use; never published as-is).
//
// Usage: node scripts/fetch-feeds.mjs [--force]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { XMLParser } from "fast-xml-parser";

const root = new URL("..", import.meta.url);
const cfg = JSON.parse(readFileSync(new URL("scripts/sources.json", root), "utf8"));
const dataDir = new URL("data/", root);
const storePath = new URL("feed-items.json", dataDir);
mkdirSync(dataDir, { recursive: true });
const store = existsSync(storePath) ? JSON.parse(readFileSync(storePath, "utf8")) : { state: {}, items: [] };
const force = process.argv.includes("--force");
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@" });

const strip = (s) => String(s ?? "").replace(/Continue reading\s*(»|&raquo;)?/gi, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
const kw = cfg.keywords.map((k) => k.toLowerCase());
const relevant = (t) => kw.some((k) => t.toLowerCase().includes(k));

function parseFeed(xml) {
  const doc = parser.parse(xml);
  const rssItems = doc?.rss?.channel?.item;
  const atomItems = doc?.feed?.entry;
  const list = [].concat(rssItems ?? atomItems ?? []);
  return list.map((it) => ({
    title: strip(it.title?.["#text"] ?? it.title),
    url: typeof it.link === "string" ? it.link : it.link?.["@href"] ?? it.guid?.["#text"] ?? it.guid,
    published: new Date(it.pubDate ?? it.published ?? it.updated ?? Date.now()).toISOString(),
    excerpt: strip(it.description ?? it.summary ?? it["content:encoded"]).slice(0, 300),
    author: strip(it["dc:creator"] ?? it.author?.name ?? it.author ?? ""),
  }));
}

let added = 0;
for (const src of cfg.sources.filter((s) => s.enabled)) {
  const st = store.state[src.id] ?? {};
  if (!force && st.fetchedAt && Date.now() - Date.parse(st.fetchedAt) < cfg.minHoursBetweenFetches * 3600e3) {
    console.log(`- ${src.id}: skipped (fetched ${st.fetchedAt})`);
    continue;
  }
  const headers = { "User-Agent": cfg.userAgent, Accept: "application/rss+xml, application/atom+xml, application/xml;q=0.9" };
  if (st.etag) headers["If-None-Match"] = st.etag;
  if (st.lastModified) headers["If-Modified-Since"] = st.lastModified;
  try {
    const res = await fetch(src.url, { headers, signal: AbortSignal.timeout(20000) });
    store.state[src.id] = { ...st, fetchedAt: new Date().toISOString(), status: res.status };
    if (res.status === 304) { console.log(`- ${src.id}: not modified`); continue; }
    if (!res.ok) { console.warn(`! ${src.id}: HTTP ${res.status}, skipped`); continue; }
    store.state[src.id].etag = res.headers.get("etag") ?? undefined;
    store.state[src.id].lastModified = res.headers.get("last-modified") ?? undefined;
    const items = parseFeed(await res.text());
    let n = 0;
    for (const it of items) {
      if (!it.url || !it.title) continue;
      if (!relevant(`${it.title} ${it.excerpt}`)) continue;
      if (src.onlyBlue && !/blizzard|community manager|\bCM\b/i.test(it.author)) continue;
      const id = createHash("sha1").update(it.url).digest("hex").slice(0, 16);
      if (store.items.some((x) => x.id === id)) continue;
      store.items.push({ id, source: src.id, tier: src.tier, ...it, fetchedAt: new Date().toISOString(), used: false });
      n++;
    }
    added += n;
    console.log(`+ ${src.id}: ${items.length} items, ${n} new and relevant`);
  } catch (e) {
    store.state[src.id] = { ...st, fetchedAt: new Date().toISOString(), error: String(e.message ?? e) };
    console.warn(`! ${src.id}: ${e.message ?? e}`);
  }
}
// Keep 30 days.
store.items = store.items.filter((x) => Date.now() - Date.parse(x.published) < 30 * 864e5);
writeFileSync(storePath, JSON.stringify(store, null, 2));
console.log(`done: ${added} new item(s), ${store.items.length} stored in data/feed-items.json`);
