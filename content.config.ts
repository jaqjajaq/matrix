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
    })
  }
})