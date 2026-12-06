import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum([
      "Finance",
      "Credit Risk",
      "Valuation",
      "Equity Research",
      "Operations",
      "Automation",
      "CFA Notes",
      "Ideas"
    ]).default("Finance"),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    canonicalSubstack: z.string().url().optional(),
    noSecurityView: z.boolean().default(true)
  })
});

export const collections = { blog };
