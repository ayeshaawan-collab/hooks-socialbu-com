<script setup lang="ts">
const config = useRuntimeConfig()
const socialbuUrl = config.public.socialbuUrl as string
const siteUrl = (config.public.siteUrl as string).replace(/\/$/, '')

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${socialbuUrl}#organization`,
            name: 'SocialBu',
            url: socialbuUrl,
            logo: {
              '@type': 'ImageObject',
              url: 'https://socialbu.com/images/redesign/logo.svg'
            }
          },
          {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: 'SocialBu Hooks',
            publisher: { '@id': `${socialbuUrl}#organization` }
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <div class="min-h-screen bg-socialbu-light text-slate-900">
    <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <NuxtLink to="/" class="flex items-center gap-3">
          <img
            src="https://socialbu.com/images/redesign/logo.svg"
            alt="SocialBu"
            class="h-8 w-8"
            width="32"
            height="32"
          />
          <div class="leading-tight">
            <div class="text-sm font-bold">Hooks</div>
            <div class="text-xs text-slate-500">260+ proven opening lines</div>
          </div>
        </NuxtLink>

        <div class="flex items-center gap-2">
          <NuxtLink to="/categories" class="btn btn-ghost">Categories</NuxtLink>
          <a
            :href="socialbuUrl"
            class="btn btn-primary"
            target="_blank"
            rel="noopener"
          >
            Sign up for SocialBu
          </a>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-8">
      <slot />
    </main>

    <footer class="border-t border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <p>
          Built by <a class="text-socialbu-primary hover:underline" :href="socialbuUrl" target="_blank" rel="noopener">SocialBu</a>.
          Copy a hook → paste it into your next post → schedule it in minutes.
        </p>
        <div class="flex items-center gap-4">
          <a class="hover:underline" href="/sitemap.xml">Sitemap</a>
          <a class="hover:underline" href="/robots.txt">Robots</a>
        </div>
      </div>
    </footer>
  </div>
</template>
