<script setup lang="ts">
import type { DashboardApi } from '@/api/dashboard.api'
import BaseCard from '@/components/base/BaseCard.vue'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getDashboardImageUrl } from '@/api/dashboard.api'

const props = defineProps<{
  dashboard: DashboardApi
}>()

const isExternal = computed(() => /^https?:\/\//i.test(props.dashboard.url))

const linkProps = computed(() => {
  if (isExternal.value) {
    return {
      href: props.dashboard.url,
      target: '_blank',
      rel: 'noopener noreferrer',
    }
  }
  return { to: props.dashboard.url }
})

const Tag = computed(() => (isExternal.value ? 'a' : RouterLink))

const dashboardImage = computed(() =>
  getDashboardImageUrl(props.dashboard.imageUrl || props.dashboard.imagePath)
)
</script>

<template>
  <component :is="Tag" v-bind="linkProps" class="block">
    <BaseCard hoverable clickable :padding="false" class="overflow-hidden">
      <div class="h-64 border-b border-[#e8e7e4] bg-[#f2f1ef]">
        <img
          v-if="dashboardImage"
          :src="dashboardImage"
          :alt="dashboard.title"
          class="h-full w-full object-cover"
        />
        <div v-else class="flex h-full flex-col items-center justify-center gap-2">
          <svg class="h-10 w-10 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
          <span class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4e9090]">Preview Dashboard</span>
        </div>
      </div>
      <div class="p-5">
        <h2 class="font-display text-xl leading-7 text-[#2d3340] mb-1.5">{{ dashboard.title }}</h2>
        <p class="text-sm text-[#6b6b65] mb-4 line-clamp-2">{{ dashboard.description }}</p>
        <div class="flex items-center justify-end border-t border-[#e8e7e4] pt-3">
          <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e84e20]">
            Buka Dashboard
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </BaseCard>
  </component>
</template>
