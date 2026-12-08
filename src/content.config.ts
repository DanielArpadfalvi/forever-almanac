import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { CATEGORY_KEYS } from "./lib/categories.mjs";

// Authorship: "human" = written by Forever Workshop; "ai-reviewed" = AI draft, approved by a human;
// "ai-auto" = AI from official sources, not yet human-reviewed (only allowed for kind=daily, plan 4.3).
const authorship = z.enum(["human", "ai-assisted", "ai-reviewed", "ai-auto"]);

const guides = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    type: z.enum(["hub", "guide", "quick", "data"]),
    topics: z.array(z.string()),
    classes: z.array(z.string()).default([]),
    patch: z.string(),
    last_verified: z.coerce.date(),
    confidence: z.enum(["early", "tested", "stable"]),
    authorship,
    sources: z.array(z.string().url()).default([]),
    related_addons: z.array(z.string()).max(2).default([]),
    affiliate: z.enum(["inline", "sidebar", "none"]).default("sidebar"),
    order: z.number().default(100),
    changelog: z.array(z.object({ date: z.coerce.date(), note: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.coerce.date(),
    kind: z.enum(["daily", "weekly", "article"]),
    categories: z.array(z.enum(CATEGORY_KEYS as [string, ...string[]])).min(1).default(["general"]),
    authorship,
    reviewed_by: z.string().optional(),
    reviewed_on: z.coerce.date().optional(),
    sources: z.array(z.string().url()).min(1),
    related_addons: z.array(z.string()).max(2).default([]),
    draft: z.boolean().default(false),
    retracted: z.boolean().default(false),
  }),
});

export const collections = { guides, posts };
