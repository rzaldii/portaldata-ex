<script setup lang="ts">
import { computed } from 'vue'
import type { HomeStatIcon } from '@/data/homeDashboard'

const props = defineProps<{
  label: string
  value: number
  icon: HomeStatIcon
}>()

const formattedValue = computed(() => props.value.toLocaleString('id-ID'))
</script>

<template>
  <div class="flex min-w-0 flex-col items-center px-3 py-4 text-center [&:not(:last-child)]:border-r [&:not(:last-child)]:border-[#e8e7e4]">
    <svg v-if="icon === 'visitors'" class="h-5 w-5 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="7" ry="3" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 5v7c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 12v7c0 1.7 3.1 3 7 3s7-1.3 7-3v-7" />
    </svg>
    <svg v-else-if="icon === 'datasets'" class="h-5 w-5 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 7.5A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v10a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5v-10zM8 9h8M8 13h8M8 17h4" />
    </svg>
    <svg v-else-if="icon === 'publications'" class="h-5 w-5 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 7.5A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v10a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 17.5v-10zM8 9h8M8 13h8M8 17h4" />
    </svg>
    <svg v-else-if="icon === 'categories'" class="h-5 w-5 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
    <svg v-else class="h-5 w-5 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
    </svg>
    <p class="mt-2 font-mono text-[20px] sm:text-[22px] font-semibold leading-tight text-[#2d3340] tabular-nums">
      {{ formattedValue }}
    </p>
    <p class="mt-1 text-[10px] leading-[13px] tracking-[0.5px] text-[#6b6b65] uppercase font-medium">
      {{ label }}
    </p>
  </div>
</template>
