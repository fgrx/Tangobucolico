import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

export const collections = {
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
    }),
  }),
};