<script setup lang="ts">
import {
  PLATFORM_LABELS,
  GOAL_LABELS,
  TYPE_LABELS,
  type Platform,
  type Goal,
  type HookType
} from '~/lib/hooks'

const props = defineProps<{
  platform?: Platform
  goal?: Goal
  hookType?: HookType
  q?: string
}>()

const emit = defineEmits<{
  (e: 'update:platform', v: Platform | undefined): void
  (e: 'update:goal', v: Goal | undefined): void
  (e: 'update:hookType', v: HookType | undefined): void
  (e: 'update:q', v: string): void
}>()

const platformModel = computed({
  get: () => props.platform,
  set: (v) => emit('update:platform', v)
})
const goalModel = computed({
  get: () => props.goal,
  set: (v) => emit('update:goal', v)
})
const typeModel = computed({
  get: () => props.hookType,
  set: (v) => emit('update:hookType', v)
})

const qModel = computed({
  get: () => props.q || '',
  set: (v) => emit('update:q', v)
})
</script>

<template>
  <div class="card">
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div class="flex flex-col gap-3 md:flex-row md:items-center">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="(label, key) in PLATFORM_LABELS"
            :key="key"
            class="chip"
            :class="platformModel === key ? 'chip-active' : ''"
            @click="platformModel = platformModel === key ? undefined : (key as any)"
          >
            {{ label }}
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="(label, key) in GOAL_LABELS"
            :key="key"
            class="chip"
            :class="goalModel === key ? 'chip-active' : ''"
            @click="goalModel = goalModel === key ? undefined : (key as any)"
          >
            {{ label }}
          </button>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="(label, key) in TYPE_LABELS"
            :key="key"
            class="chip"
            :class="typeModel === key ? 'chip-active' : ''"
            @click="typeModel = typeModel === key ? undefined : (key as any)"
          >
            {{ label }}
          </button>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <input
          v-model="qModel"
          type="search"
          placeholder="Search hooks (e.g., client, algorithm, unpopular…)"
          class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-blue-300 md:w-80"
        />
      </div>
    </div>
  </div>
</template>
