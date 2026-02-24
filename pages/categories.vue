<script setup lang="ts">
import { PLATFORM_LABELS, GOAL_LABELS, TYPE_LABELS } from '~/lib/hooks'

useCanonical()

useSeoMeta({
  title: 'Hook categories',
  description:
    'Browse hooks by platform, goal, and hook type. SEO-friendly category pages for creators and marketers.'
})
</script>

<template>
  <section class="mb-8">
    <h1 class="text-3xl font-extrabold tracking-tight text-slate-900">Browse categories</h1>
    <p class="mt-2 max-w-2xl text-base text-slate-600">
      Every category below is a real, indexable page (great for SEO + sharing with your team).
    </p>
  </section>

  <div class="grid gap-6 md:grid-cols-2">
    <div v-for="(pLabel, p) in PLATFORM_LABELS" :key="p" class="card">
      <h2 class="text-lg font-bold">{{ pLabel }}</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <NuxtLink :to="`/p/${p}`" class="chip">All</NuxtLink>
        <NuxtLink v-for="(gLabel, g) in GOAL_LABELS" :key="g" :to="`/p/${p}/g/${g}`" class="chip">
          {{ gLabel }}
        </NuxtLink>
      </div>

      <div class="mt-4">
        <p class="mb-2 text-sm font-semibold text-slate-700">Hook types</p>
        <div class="flex flex-wrap gap-2">
          <NuxtLink v-for="(tLabel, t) in TYPE_LABELS" :key="t" :to="`/p/${p}/t/${t}`" class="chip">
            {{ tLabel }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
