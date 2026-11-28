import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

export const collections = {
  actus: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/actus" }),
    schema: z.object({
      title: z.string().trim().min(1),
      date: z.string().trim().min(1),
      place: z.string().trim().min(1),
      image: z.string().trim().min(1),
      imageAlt: z.string().trim().min(1),
      href: z.string().trim().min(1),
    }),
  }),
  pages: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
    schema: z.object({
      title: z.string(),
      slug: z.string(),
      description: z.string().optional(),
      subtitle: z.string().optional(),
      image: z.string().optional(),
      ogImage: z.string().optional(),
      hasTopBanner: z.boolean().optional(),
      lang: z.enum(["fr", "en"]).optional(),
    }),
  }),
  editions: defineCollection({
    loader: glob({
      pattern: "**/*.{md,mdx}",
      base: "src/content/festival-editions",
    }),
    schema: z.object({
      title: z.string(),
      slug: z.string(),
      year: z.number(),
      subtitle: z.string().optional(),
      description: z.string().optional(),
      image: z.string().optional(),
      cardImage: z.string().optional(),
      ogImage: z.string().optional(),
      hasTopBanner: z.boolean().optional(),
    }),
  }),
};
