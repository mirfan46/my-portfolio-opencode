import { defineConfig, defineCollection, s } from "velite";

const projects = defineCollection({
  name: "Project",
  pattern: "projects/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      slug: s.slug("projects"),
      description: s.string().max(399),
      date: s.isodate(),
      image: s.image().optional(),
      tags: s.array(s.string()),
      featured: s.boolean().optional().default(false),
      category: s.string(),
      links: s
        .object({
          live: s.string().optional(),
          github: s.string().optional(),
        })
        .optional()
        .default({}),
      content: s.markdown(),
    })
    .transform((data) => ({ ...data, permalink: `/projects/${data.slug}` })),
});

const experiences = defineCollection({
  name: "Experience",
  pattern: "experiences/**/*.mdx",
  schema: s
    .object({
      company: s.string().max(99),
      role: s.string().max(99),
      duration: s.string().max(99),
      description: s.string().max(399),
      highlights: s.array(s.string()).optional().default([]),
      order: s.number().optional().default(0),
      content: s.markdown(),
    })
    .transform((data) => ({ ...data })),
});

const posts = defineCollection({
  name: "Post",
  pattern: "posts/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      slug: s.slug("posts"),
      description: s.string().max(399),
      date: s.isodate(),
      tags: s.array(s.string()).optional().default([]),
      published: s.boolean().optional().default(true),
      content: s.markdown(),
    })
    .transform((data) => ({ ...data, permalink: `/blog/${data.slug}` })),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:8].[ext]",
    clean: true,
    format: "esm",
  },
  collections: { projects, experiences, posts },
  mdx: {
    gfm: true,
    copyLinkedFiles: false,
  },
});
