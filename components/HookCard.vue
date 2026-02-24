<script setup lang="ts">
import type { Hook } from '~/lib/hooks'

const props = defineProps<{ hook: Hook }>()

const copied = ref(false)
let timer: any

async function copy() {
  try {
    await navigator.clipboard.writeText(props.hook.text)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1200)
  } catch {
    // fallback
    const el = document.createElement('textarea')
    el.value = props.hook.text
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1200)
  }
}

const config = useRuntimeConfig()
const socialbuUrl = config.public.socialbuUrl as string
</script>

<template>
  <div class="card">
    <p class="whitespace-pre-wrap text-base leading-relaxed text-slate-900">
      {{ hook.text }}
    </p>

    <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap gap-2 text-xs">
        <span class="rounded-full bg-slate-100 px-2 py-1 text-slate-700">
          {{ hook.goal }}
        </span>
        <span class="rounded-full bg-slate-100 px-2 py-1 text-slate-700">
          {{ hook.hookType }}
        </span>
      </div>

      <div class="flex items-center gap-2">
        <button class="btn btn-ghost" @click="copy">
          {{ copied ? 'Copied!' : 'Copy' }}
        </button>
        <a
          class="btn btn-primary"
          :href="socialbuUrl"
          target="_blank"
          rel="noopener"
        >
          Try this in SocialBu
        </a>
      </div>
    </div>
  </div>
</template>
