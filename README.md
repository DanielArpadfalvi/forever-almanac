# Forever Almanac

Community site for **WoW: Forever** players: live raid reset timer, raid and leveling guides, an event calendar,
a daily news digest and the free addons made by [Forever Workshop](https://forever-workshop.pages.dev).

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321 (draft posts are visible here)
npm run build    # static build into dist/, then the promo-rules check
```

## Content

- Guides: `src/content/guides/` (Markdown with frontmatter: patch, last_verified, confidence, sources, changelog).
- News: `src/content/posts/`. Posts with `draft: true` never reach a production build.
- Raid resets: `src/data/resets.mjs`. Events: `src/data/events.mjs`. Addons: `src/data/addons.mjs`.

## Daily digest

`.github/workflows/daily-digest.yml` fetches feeds (`scripts/fetch-feeds.mjs`), lets an AI agent draft a digest
(`scripts/draft-digest.mjs`), fact-checks it against the sources and opens a pull request with `draft: true`.
A person reviews it, sets `draft: false` and merges. Nothing is published automatically. See the
[AI policy](https://forever-almanac.pages.dev/ai-policy/).

## Rules for promotions

At most two addon cards, one affiliate box and four ad slots per page; affiliate links must carry
`rel="sponsored"`. `scripts/check-promo.mjs` enforces this after every build.

## Legal

Fan site, not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft and Blizzard Entertainment
are trademarks or registered trademarks of Blizzard Entertainment, Inc. Code: MIT.
