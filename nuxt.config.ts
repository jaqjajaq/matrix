// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: [
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/fonts',
    '@comark/nuxt',
    '@nuxtjs/supabase'
  ],
  css: ['~/assets/css/main.css', "katex/dist/katex.min.css"],
  content: {
    build: {
      markdown: {
        remarkPlugins: {
          "remark-math": {},
        },
        rehypePlugins: {
          "rehype-katex": {}
        },
      },
    },
  },

  supabase: {
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      include: ['/app/**', '/app'],
      exclude: [],
      saveRedirectToCookie: false,
    }
  },

  alias: {
    cookie: 'cookie-es',
  },
  nitro: {
    alias: {
      cookie: 'cookie-es',
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        types: ['node']
      }
    }
  }
})