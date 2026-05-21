import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    resource_categories: defineCollection({
      type: 'page',
      source: 'resources/**/index.md',
      schema: z.object({
        icon: z.string()
      })
    }),
    resources: defineCollection({
      // Specify the type of content in this collection
      type: 'page',
      // Load every file inside the `content` directory
      source: 'resources/**/!(index).md',

      schema: z.object({
        image: z.string()
      }),
    }),

    courses: defineCollection({
      type: 'page',
      source: 'courses/*.md',
      schema: z.object({
        image: z.string(),
        slug: z.string(),
        order: z.number().default(0),
        subtests: z.array(
          z.object({
            title: z.string(),
            topics: z.array(z.string()),
          })
        ).optional(),
        modules: z.array(z.string()).optional(),
      })
    }),
    subjects: defineCollection({
      type: 'page',
      source: 'subjects/*/index.md',
      schema: z.object({
        order: z.number().default(0),
        slug: z.string(),
      }),
    }),
    topics: defineCollection({
      type: 'page',
      source: 'subjects/*/*/index.md',
      schema: z.object({
        order: z.number().default(0),
        slug: z.string(),
      }),
    }),
    lessons: defineCollection({
      type: 'page',
      source: 'subjects/*/*/*.md',
      schema: z.object({
        order: z.number().default(0),
        slug: z.string(),
      }),
    }),
  }
})