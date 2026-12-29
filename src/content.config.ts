import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const link = z.object({
  label: z.string(),
  href: z.url(),
  primary: z.boolean().optional(),
});

const works = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/works" }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    kind: z.string(),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imagePosition: z.string().optional(),
    showFullImage: z.boolean().optional(),
    achievements: z.array(z.union([
      z.string(),
      z.object({ label: z.string(), value: z.string(), suffix: z.string() }),
    ])).optional(),
    qiitaArticles: z.array(link).optional(),
    links: z.array(link).min(1),
  }),
});

export const collections = { works };
