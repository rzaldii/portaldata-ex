<script setup lang="ts">
import { computed } from 'vue'
import type { HomeStatIcon } from '@/data/homeDashboard'

const props = defineProps<{
  label: string
  value: number
  icon: HomeStatIcon
}>()

const formattedValue = computed(() =>
  props.value.toLocaleString('id-ID'),
)
</script>

<template>
  <div
    class="flex min-h-[108px] flex-col justify-between rounded-2xl border border-white/70 bg-white/95 p-3.5 shadow-md backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
  >
    <div class="flex items-start justify-between gap-2">
      <div
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700"
      >
        <!-- Visitor -->
        <svg
          v-if="icon === 'visitors'"
          xmlns="http://www.w3.org/2000/svg"
          class="h-4.5 w-4.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M2.25 12s3.75-6 9.75-6 9.75 6 9.75 6-3.75 6-9.75 6S2.25 12 2.25 12Z"
          />
          <circle
            cx="12"
            cy="12"
            r="2.5"
          />
        </svg>

        <!-- Publication -->
        <svg
          v-else-if="icon === 'publications'"
          xmlns="http://www.w3.org/2000/svg"
          class="h-4.5 w-4.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 3h9l4 4v14H6V3Z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M14 3v5h5M9 13h6M9 17h6"
          />
        </svg>

        <!-- Download -->
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="h-4.5 w-4.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"
          />
        </svg>
      </div>
    </div>

    <div class="mt-3">
      <p class="text-xl font-bold leading-none text-[#1a1a2e]">
        {{ formattedValue }}
      </p>

      <p class="mt-1.5 text-[11px] font-medium leading-tight text-slate-500">
        {{ label }}
      </p>
    </div>
  </div>
</template>