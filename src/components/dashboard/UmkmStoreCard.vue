<script setup lang="ts">
import type { UmkmStore } from '@/types'
import BaseBadge from '@/components/base/BaseBadge.vue'

defineProps<{
  store: UmkmStore
}>()

function getMarketplaceColor(marketplace: string): string {
  const colors: Record<string, string> = {
    tokopedia: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    shopee: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }
  return colors[marketplace.toLowerCase()] || 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
}

function renderRating(rating: number) {
  const stars = Math.round(rating)
  return '⭐'.repeat(Math.min(stars, 5)) + (stars < 5 ? '☆'.repeat(5 - stars) : '')
}

function handleClick(url: string) {
  window.open(url, '_blank')
}
</script>

<template>
  <div
    class="group cursor-pointer transition-all duration-200 hover:-translate-y-1"
    @click="handleClick(store.store_url)"
    :style="{
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
    }"
  >
    <!-- Image -->
    <div class="relative h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden">
      <img
        v-if="store.image_url"
        :src="store.image_url"
        :alt="store.store_name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div v-else class="w-full h-full flex items-center justify-center" :style="{ color: 'var(--text-muted)' }">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <!-- Marketplace Badge -->
      <div class="absolute top-2 right-2">
        <BaseBadge :class="getMarketplaceColor(store.marketplace)">
          {{ store.marketplace }}
        </BaseBadge>
      </div>
    </div>

    <!-- Content -->
    <div class="p-3">
      <!-- Store Name -->
      <h3 class="text-sm font-semibold line-clamp-2 mb-3" :style="{ color: 'var(--text)' }">
        {{ store.store_name }}
      </h3>

      <!-- Rating and Sold -->
      <div class="flex items-center justify-between mb-3 text-xs" :style="{ color: 'var(--text-muted)' }">
        <span>{{ renderRating(Number(store.rating)) }} {{ Number(store.rating).toFixed(1) }}</span>
        <span>{{ Number(store.sold_count) }}+ terjual</span>
      </div>

      <!-- View Store Button -->
      <div class="flex items-center justify-center gap-1 text-xs font-medium" :style="{ color: 'var(--primary-700)' }">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Kunjungi Toko
      </div>
    </div>
  </div>
</template>
