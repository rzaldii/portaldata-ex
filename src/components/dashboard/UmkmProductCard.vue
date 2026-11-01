<script setup lang="ts">
import { ref } from 'vue'
import type { UmkmProduct } from '@/types'
import { getFullImageUrl } from '@/utils/image'

const props = defineProps<{
  product: UmkmProduct
}>()

const imageError = ref(false)

function handleImageError() {
  imageError.value = true
}

function getMarketplaceStyle(marketplace: string): string {
  const lower = marketplace.toLowerCase()
  if (lower === 'tokopedia') {
    return 'background-color: #42b549; color: white;'
  } else if (lower === 'shopee') {
    return 'background-color: #ee4d2d; color: white;'
  }
  return 'background-color: #6b7280; color: white;'
}

function getStatusStyle(status: string | null): string {
  switch (status) {
    case 'verified':
      return 'background-color: #10b981; color: white;'
    case 'candidate':
      return 'background-color: #f59e0b; color: white;'
    case 'rejected':
      return 'background-color: #ef4444; color: white;'
    default:
      return 'background-color: #6b7280; color: white;'
  }
}

function getStatusLabel(status: string | null): string {
  switch (status) {
    case 'verified':
      return 'Terverifikasi'
    case 'candidate':
      return 'Kandidat'
    case 'rejected':
      return 'Ditolak'
    default:
      return 'Belum'
  }
}

function formatPrice(price: number): string {
  return `Rp ${price.toLocaleString('id-ID')}`
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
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
    <div class="relative h-50 bg-gray-200 dark:bg-gray-700 overflow-hidden">
      <img
        v-if="props.product.image_url && !imageError"
        :src="getFullImageUrl(props.product.image_url)"
        :alt="props.product.product_name"
        referrerpolicy="no-referrer"
        crossorigin="anonymous"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        @error="handleImageError"
      />
      <div v-else class="w-full h-full flex items-center justify-center" :style="{ color: 'var(--text-muted)' }">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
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

      <!-- Status Badge & Location -->
      <div class="flex items-center justify-between mb-2">
        <span
          v-if="product.umkm_status"
          class="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded"
          :style="getStatusStyle(product.umkm_status)"
        >
          {{ getStatusLabel(product.umkm_status) }}
        </span>
        <span class="text-xs" :style="{ color: 'var(--text-muted)' }">
          {{ [product.kabupaten, product.kecamatan].filter(Boolean).join(', ') || product.location || 'Lokasi belum tersedia' }}
        </span>
      </div>

      <!-- Rating and Sold -->
      <div class="flex items-center justify-between mb-3 text-xs" :style="{ color: 'var(--text-muted)' }">
        <div class="flex items-center gap-1">
          <!-- Star Rating SVG -->
          <div v-if="Number(product.rating) > 0" class="flex items-center">
            <svg v-for="i in 5" :key="i" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient :id="`star-p-${product.id || String(product.product_name).replace(/[^a-zA-Z0-9]/g, '')}-${i}`">
                  <stop
                    :offset="`${Math.max(0, Math.min(1, Number(product.rating) - (i - 1))) * 100}%`"
                    stop-color="#fbbf24"
                  />
                  <stop
                    :offset="`${Math.max(0, Math.min(1, Number(product.rating) - (i - 1))) * 100}%`"
                    stop-color="#d1d5db"
                  />
                </linearGradient>
              </defs>
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                :fill="`url(#star-p-${product.id || String(product.product_name).replace(/[^a-zA-Z0-9]/g, '')}-${i})`"
                stroke="#d1d5db"
                stroke-width="0.5"
              />
            </svg>
          </div>
          <span>{{ Number(product.rating) > 0 ? Number(product.rating).toFixed(1) : 'Belum ada rating' }}</span>
        </div>
        <span>{{ Number(product.sold_count) > 0 ? `${Number(product.sold_count)}+ terjual` : 'Jumlah terjual belum tersedia' }}</span>
      </div>

      <!-- Price & Marketplace -->
      <div class="flex items-center justify-between">
        <!-- Price -->
        <div class="font-semibold text-sm" :style="{ color: 'var(--primary-700)' }">
          {{ formatPrice(Number(product.price)) }}
        </div>
        <!-- Marketplace Badge -->
        <div class="flex items-center">
          <span
            class="inline-flex items-center px-2 py-1 text-xs font-medium rounded"
            :style="getMarketplaceStyle(product.marketplace)"
          >
            {{ product.marketplace }}
          </span>
        </div>
      </div>

      <!-- Source Updated At -->
      <div v-if="product.source_updated_at" class="mt-3 pt-2 border-t text-xs" :style="{ borderColor: 'var(--border)', color: 'var(--text-muted)' }">
        Data diperbarui: {{ formatDate(product.source_updated_at) }}
      </div>
    </div>
  </div>
</template>
