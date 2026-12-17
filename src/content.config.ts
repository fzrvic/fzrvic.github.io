import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

export const AccentSchema = z.enum(['teal', 'vermilion', 'ochre', 'cobalt']);

const products = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    shortLabel: z.string(),
    tagline: z.string(),
    summary: z.string(),
    year: z.string(),
    status: z.enum(['Live', 'Open source', 'Active lab']),
    impact: z.string(),
    accent: AccentSchema,
    order: z.number().default(99),
    highlights: z.array(z.string()),
    stack: z.array(z.string()),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/experience' }),
  schema: z.object({
    company: z.string(),
    companyDesc: z.string(),
    role: z.string(),
    period: z.string(),
    location: z.string().default('Jakarta, Indonesia'),
    summary: z.string(),
    accent: AccentSchema,
    order: z.number().default(99),
    projects: z.array(
      z.object({
        name: z.string(),
        outcome: z.string(),
        detail: z.string(),
      })
    ),
    stack: z.array(z.string()),
  }),
});

const strengths = defineCollection({
  loader: file('./src/content/strengths/strengths.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    domain: z.string(),
    accent: AccentSchema,
    metric: z.string(),
    summary: z.string(),
    proofPoints: z.array(z.string()),
  }),
});

const techstack = defineCollection({
  loader: file('./src/content/techstack/stack.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    category: z.string(),
    accent: AccentSchema,
    years: z.string(),
    summary: z.string(),
    skills: z.array(z.string()),
    usedIn: z.array(z.string()),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    accent: AccentSchema.default('vermilion'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const letters = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/letters' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    location: z.string().default('Jakarta, Indonesia'),
    headline: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    accent: AccentSchema.default('teal'),
    highlights: z
      .array(
        z.object({
          label: z.string(),
          accent: AccentSchema,
          text: z.string(),
        })
      )
      .default([]),
    proofCards: z.array(
      z.object({
        title: z.string(),
        domain: z.string(),
        accent: AccentSchema,
        metric: z.string(),
        points: z.array(z.string()),
        links: z
          .array(
            z.object({
              label: z.string(),
              href: z.string(),
              external: z.boolean().default(false),
            })
          )
          .default([]),
      })
    ),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  products,
  experience,
  strengths,
  techstack,
  writing,
  letters,
};
