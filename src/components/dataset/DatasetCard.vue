<script setup lang="ts">
import type { Dataset } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'
import { categories } from '@/data/categories'
// import { agencies } from '@/data/agencies'

defineProps<{
  dataset: Dataset
}>()

function getCategoryName(id: string): string {
  return categories.find(c => c.id === id)?.name || ''
}

function getCategoryImage(id: string): string {
  return categories.find(c => c.id === id)?.image || '/images/categories/economy.png'
}

// function getAgencyName(id: string): string {
//   return agencies.find(a => a.id === id)?.name || ''
// }

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<template>
  <RouterLink :to="`/dataset/${dataset.slug}`">
    <BaseCard hoverable clickable>
      <div class="flex gap-2 items-center">
        <div class="w-20 h-20 md:w-28 md:h-28 p-3 md:p-4 md:ml-2 shrink-0 rounded-lg flex items-center justify-center">
          <img :src="getCategoryImage(dataset.categoryId)" alt="Category">
        </div>
        <div class="min-w-0 flex-1 py-2 pr-2">
          <h3 class="text-base md:text-xl font-semibold mb-2 line-clamp-2" style="color: var(--text);">{{ dataset.title
          }}</h3>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs md:text-sm" style="color: var(--text-muted);">
            <span class="inline-flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {{ getCategoryName(dataset.categoryId) }}
            </span>
            <span class="inline-flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              {{ dataset.sumberData }}
            </span>
            <span class="inline-flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {{ formatDate(dataset.releaseDate) }}
            </span>
          </div>
        </div>
      </div>
    </BaseCard>
  </RouterLink>
</template>
