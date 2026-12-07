import { getCollection } from "astro:content";

// Drafts and retracted posts are visible in `astro dev` (with a badge) but never in a production build.
const visible = (e) => !e.data.retracted && (import.meta.env.DEV || !e.data.draft);

export async function getGuides() {
  return (await getCollection("guides", visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts(kinds) {
  const all = await getCollection("posts", visible);
  return all.filter((p) => !kinds || kinds.includes(p.data.kind)).sort((a, b) => b.data.date - a.data.date);
}

export const fmtDate = (d) => d.toISOString().slice(0, 10);
