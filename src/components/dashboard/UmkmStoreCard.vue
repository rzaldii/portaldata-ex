<script setup lang="ts">
import { ref } from 'vue'
import type { UmkmStore } from '@/types'
import { getFullImageUrl } from '@/utils/image'

const props = defineProps<{
  store: UmkmStore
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
    @click="handleClick(store.store_url)"
    :style="{
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
    }"
  >
    <!-- Image -->
    <div class="relative h-40 bg-gray-200 dark:bg-gray-700 overflow-hidden flex items-center justify-center">
      <img
        v-if="props.store.image_url && !imageError"
        :src="getFullImageUrl(props.store.image_url)"
        :alt="props.store.store_name"
        referrerpolicy="no-referrer"
        crossorigin="anonymous"
        class="w-34 h-34 object-cover group-hover:scale-105 transition-transform duration-300 rounded-full border-2 border-surface-400"
        @error="handleImageError"
      />
      <div v-else class="w-full h-full flex items-center justify-center" :style="{ color: 'var(--text-muted)' }">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
    </div>

    <!-- Content -->
    <div class="p-3">
      <!-- Store Name -->
      <h3 class="text-sm font-semibold line-clamp-2 mb-3" :style="{ color: 'var(--text)' }">
        {{ store.store_name }}
      </h3>

      <!-- Status Badge & Location -->
      <div class="flex items-center justify-between mb-2">
        <span
          v-if="store.umkm_status"
          class="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded"
          :style="getStatusStyle(store.umkm_status)"
        >
          {{ getStatusLabel(store.umkm_status) }}
        </span>
        <span class="text-xs" :style="{ color: 'var(--text-muted)' }">
          {{ [store.kabupaten, store.kecamatan].filter(Boolean).join(', ') || store.location_text || 'Lokasi belum tersedia' }}
        </span>
      </div>

      <!-- Rating and Sold -->
      <div class="flex items-center justify-between mb-3 text-xs" :style="{ color: 'var(--text-muted)' }">
        <div class="flex items-center gap-1">
          <!-- Star Rating SVG -->
          <div v-if="Number(store.rating) > 0" class="flex items-center">
            <svg v-for="i in 5" :key="i" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient :id="`star-s-${store.id || String(store.store_name).replace(/[^a-zA-Z0-9]/g, '')}-${i}`">
                  <stop
                    :offset="`${Math.max(0, Math.min(1, Number(store.rating) - (i - 1))) * 100}%`"
                    stop-color="#fbbf24"
                  />
                  <stop
                    :offset="`${Math.max(0, Math.min(1, Number(store.rating) - (i - 1))) * 100}%`"
                    stop-color="#d1d5db"
                  />
                </linearGradient>
              </defs>
              <path
                d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                :fill="`url(#star-s-${store.id || String(store.store_name).replace(/[^a-zA-Z0-9]/g, '')}-${i})`"
                stroke="#d1d5db"
                stroke-width="0.5"
              />
            </svg>
          </div>
          <span>{{ Number(store.rating) > 0 ? Number(store.rating).toFixed(1) : 'Belum ada rating' }}</span>
        </div>
        <span>{{ Number(store.sold_count) > 0 ? `${Number(store.sold_count)}+ terjual` : 'Jumlah terjual belum tersedia' }}</span>
      </div>

      <!-- View Store Button & Marketplace Badge -->
      <div class="flex items-center justify-between">
        <!-- View Store Button -->
        <div class="flex items-center justify-center gap-1 text-xs font-medium" :style="{ color: 'var(--primary-700)' }">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Kunjungi Toko
        </div>
        <!-- Marketplace Badge -->
        <div class="flex items-center">
          <span
            class="inline-flex items-center px-2 py-1 text-xs font-medium rounded"
            :style="getMarketplaceStyle(store.marketplace)"
          >
            {{ store.marketplace }}
          </span>
        </div>
      </div>

      <!-- Source Updated At -->
      <div v-if="store.source_updated_at" class="mt-3 pt-2 border-t text-xs" :style="{ borderColor: 'var(--border)', color: 'var(--text-muted)' }">
        Data diperbarui: {{ formatDate(store.source_updated_at) }}
      </div>
    </div>
  </div>
</template>
