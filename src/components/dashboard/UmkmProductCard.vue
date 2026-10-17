<script setup lang="ts">
import type { UmkmProduct } from '@/types'
import BaseBadge from '@/components/base/BaseBadge.vue'

defineProps<{
  product: UmkmProduct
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

function formatPrice(price: number): string {
  return `Rp ${price.toLocaleString('id-ID')}`
}

function handleClick(url: string) {
  window.open(url, '_blank')
}
</script>

<template>
  <div
    class="group cursor-pointer transition-all duration-200 hover:-translate-y-1"
    @click="handleClick(product.product_url)"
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
        v-if="product.image_url"
        :src="product.image_url"
        :alt="product.product_name"
        referrerpolicy="no-referrer"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div v-else class="w-full h-full flex items-center justify-center" :style="{ color: 'var(--text-muted)' }">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <!-- Marketplace Badge -->
      <div class="absolute top-2 right-2">
        <BaseBadge :class="getMarketplaceColor(product.marketplace)">
          {{ product.marketplace }}
        </BaseBadge>
      </div>
    </div>

    <!-- Content -->
    <div class="p-3">
      <!-- Product Name -->
      <h3 class="text-sm font-semibold line-clamp-2 mb-2" :style="{ color: 'var(--text)' }">
        {{ product.product_name }}
      </h3>

      <!-- Store Name -->
      <p v-if="product.store_name" class="text-xs mb-2" :style="{ color: 'var(--text-secondary)' }">
        {{ product.store_name }}
      </p>

      <!-- Rating and Sold -->
      <div class="flex items-center justify-between mb-3 text-xs" :style="{ color: 'var(--text-muted)' }">
        <span>{{ renderRating(Number(product.rating)) }} {{ Number(product.rating).toFixed(1) }}</span>
        <span>{{ Number(product.sold_count) }}+ terjual</span>
      </div>

      <!-- Price -->
      <div class="font-semibold text-sm" :style="{ color: 'var(--primary-700)' }">
        {{ formatPrice(Number(product.price)) }}
      </div>

      <!-- Location -->
      <p v-if="product.location" class="text-xs mt-2 truncate" :style="{ color: 'var(--text-muted)' }">
        📍 {{ product.location }}
      </p>
    </div>
  </div>
</template>
