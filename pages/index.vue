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

const route = useRoute()
const router = useRouter()

const platform = ref<Platform | undefined>((route.query.platform as any) || undefined)
const goal = ref<Goal | undefined>((route.query.goal as any) || undefined)
const hookType = ref<HookType | undefined>((route.query.type as any) || undefined)
const q = ref<string>((route.query.q as any) || '')

watch([platform, goal, hookType, q], () => {
  router.replace({
    query: {
      ...(platform.value ? { platform: platform.value } : {}),
      ...(goal.value ? { goal: goal.value } : {}),
      ...(hookType.value ? { type: hookType.value } : {}),
      ...(q.value ? { q: q.value } : {})
    }
  })
})

const hooks = computed(() =>
  filterHooks({ platform: platform.value, goal: goal.value, hookType: hookType.value, q: q.value })
)

const title = computed(() => {
  const parts = []
  if (platform.value) parts.push(PLATFORM_LABELS[platform.value])
  if (goal.value) parts.push(GOAL_LABELS[goal.value])
  if (hookType.value) parts.push(TYPE_LABELS[hookType.value])
  return parts.length ? `${parts.join(' · ')} hooks` : 'Free hook library'
})

useCanonical()

useSeoMeta({
  title: title.value,
  description:
    'Free public hook library: 200+ opening lines for posts. Filter by platform, goal, and hook type. Copy instantly — no signup.'
})
</script>

<template>
  <section class="mb-8">
    <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
      Pick a hook. Make it yours. Post like a menace.
    </h1>
    <p class="mt-2 max-w-2xl text-base text-slate-600">
      260+ creator-ready opening lines for LinkedIn, X, Instagram, and TikTok — filter by goal + vibe, then copy in one click.
    </p>

    <div class="mt-4 flex flex-wrap items-center gap-3">
      <NuxtLink to="/p/linkedin" class="chip">Best LinkedIn hooks</NuxtLink>
      <NuxtLink to="/p/twitter" class="chip">Viral Twitter hooks</NuxtLink>
      <NuxtLink to="/p/instagram" class="chip">Instagram hooks</NuxtLink>
      <NuxtLink to="/p/tiktok" class="chip">TikTok hooks</NuxtLink>
    </div>
  </section>

  <FiltersBar
    v-model:platform="platform"
    v-model:goal="goal"
    v-model:hookType="hookType"
    v-model:q="q"
  />

  <section class="mt-6">
    <div class="mb-3 flex items-center justify-between">
      <h2 class="text-lg font-semibold text-slate-900">
        {{ hooks.length }} hooks
      </h2>
      <p class="text-sm text-slate-500">Tip: Copy → paste → tweak 10% → schedule it in SocialBu. Easy win.</p>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <HookCard v-for="h in hooks" :key="h.id" :hook="h" />
    </div>
  </section>
</template>
