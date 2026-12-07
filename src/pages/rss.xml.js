import rss from "@astrojs/rss";
import { getPosts } from "../lib/content.mjs";
import { SITE } from "../config.mjs";

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name} news`,
    description: SITE.tagline,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/news/${p.id}/`,
    })),
  });
}
