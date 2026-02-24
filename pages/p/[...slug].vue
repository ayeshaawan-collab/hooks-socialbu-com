<script setup lang="ts">
import {
  filterHooks,
  PLATFORM_LABELS,
  GOAL_LABELS,
  TYPE_LABELS,
  type Platform,
  type Goal,
  type HookType
} from '~/lib/hooks'

// Routes:
// /p/:platform
// /p/:platform/g/:goal
// /p/:platform/t/:type
// /p/:platform/g/:goal/t/:type

const route = useRoute()
const slug = computed(() => (route.params.slug as string[]) || [])

function parse() {
  const parts = slug.value
  const platform = (parts[0] as Platform) || undefined
  let goal: Goal | undefined
  let hookType: HookType | undefined

  for (let i = 1; i < parts.length; i++) {
    if (parts[i] === 'g') goal = parts[i + 1] as Goal
    if (parts[i] === 't') hookType = parts[i + 1] as HookType
  }

  return { platform, goal, hookType }
}

const parsed = computed(parse)

const hooks = computed(() =>
  filterHooks({
    platform: parsed.value.platform,
    goal: parsed.value.goal,
    hookType: parsed.value.hookType
  })
)

const title = computed(() => {
  const parts: string[] = []
  if (parsed.value.platform) parts.push(PLATFORM_LABELS[parsed.value.platform])
  if (parsed.value.goal) parts.push(GOAL_LABELS[parsed.value.goal])
  if (parsed.value.hookType) parts.push(TYPE_LABELS[parsed.value.hookType])
  return `${parts.join(' · ')} hooks`.replace(/^ hooks$/, 'Hooks')
})

const description = computed(() => {
  const p = parsed.value.platform ? PLATFORM_LABELS[parsed.value.platform] : 'social'
  const g = parsed.value.goal ? GOAL_LABELS[parsed.value.goal].toLowerCase() : 'engagement'
  const t = parsed.value.hookType ? TYPE_LABELS[parsed.value.hookType].toLowerCase() : 'proven'
  return `Free ${p} hooks (${t}) for ${g}. Copy an opening line, remix it, and post — no signup.`
})

useCanonical()

useSeoMeta({
  title: title.value,
  description: description.value
})
</script>

<template>
  <section class="mb-6">
    <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
      {{ title }}
    </h1>
    <p class="mt-2 max-w-2xl text-base text-slate-600">
      {{ description }}
    </p>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <NuxtLink to="/" class="chip">All hooks</NuxtLink>
      <NuxtLink v-if="slug[0]" :to="`/p/${slug[0]}/g/engagement`" class="chip">Engagement</NuxtLink>
      <NuxtLink v-if="slug[0]" :to="`/p/${slug[0]}/g/traffic`" class="chip">Traffic</NuxtLink>
      <NuxtLink v-if="slug[0]" :to="`/p/${slug[0]}/g/follows`" class="chip">Follows</NuxtLink>
      <NuxtLink v-if="slug[0]" :to="`/p/${slug[0]}/g/dms`" class="chip">DMs</NuxtLink>
    </div>
  </section>

  <section>
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-900">{{ hooks.length }} hooks</h2>
      <p class="text-sm text-slate-500">One-click copy. Creator-y, not corporate. (Still: make it yours.)</p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <HookCard v-for="h in hooks" :key="h.id" :hook="h" />
    </div>
  </section>
</template>
