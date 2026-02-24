// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/sitemap', '@nuxtjs/robots'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: (titleChunk) => {
        const base = 'SocialBu Hooks — 260+ Proven Opening Lines'
        return titleChunk ? `${titleChunk} · ${base}` : base
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Browse 260+ proven hooks (opening lines) for LinkedIn, X, Instagram, and TikTok. Filter by goal and hook type. Copy instantly — free.'
        },
        { name: 'theme-color', content: '#0557f0' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'SocialBu Hooks' },
        { property: 'og:image', content: 'https://socialbu.com/images/site/link-preview-for-homepage.webp' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: 'https://socialbu.com/images/redesign/logo.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300..900&family=Plus+Jakarta+Sans:wght@300..800&display=swap'
        }
      ]
    }
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://hooks.socialbu.com',
      socialbuUrl: 'https://socialbu.com/'
    }
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://hooks.socialbu.com'
  },

  sitemap: {
    strictNuxtContentPaths: false,
    xsl: false
  },

  robots: {
    rules: [{ userAgent: '*', allow: '/' }]
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: (() => {
        const platforms = ['linkedin', 'twitter', 'instagram', 'tiktok']
        const goals = ['engagement', 'traffic', 'follows', 'dms']
        const types = [
          'curiosity', 'contrarian', 'mistake', 'howto', 'story', 'authority',
          'fomo', 'question', 'listicle', 'timebased', 'beginner', 'advanced',
          'mythbust', 'painpoint', 'opportunity', 'salespage', 'emailsubject',
          'shortvideo', 'patterninterrupt'
        ]

        const routes: string[] = ['/', '/categories']

        for (const p of platforms) {
          routes.push(`/p/${p}`)
          for (const g of goals) routes.push(`/p/${p}/g/${g}`)
          for (const t of types) routes.push(`/p/${p}/t/${t}`)
          for (const g of goals) {
            for (const t of types) routes.push(`/p/${p}/g/${g}/t/${t}`)
          }
        }

        return routes
      })()
    }
  }
})
