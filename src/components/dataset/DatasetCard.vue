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
  return categories.find(c => c.id === id)?.image || '/images/categories/notes.png'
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
      <div class="flex items-center gap-4 md:gap-5">
        <div
          class="w-24 h-24 md:w-28 md:h-28 p-3 shrink-0 rounded-lg border border-[#dce8e8] bg-[#eef6f6] flex items-center justify-center">
          <img :src="getCategoryImage(dataset.categoryId)" alt="Category" class="h-full w-full object-contain">
        </div>
        <div class="min-w-0 flex-1 py-1">
          <h3 class="font-display text-xl leading-7 text-[#2d3340] mb-1.5 line-clamp-2">{{ dataset.title }}</h3>
          <div class="flex flex-col gap-0.5 text-sm text-[#6b6b65]">
            <span>{{ getCategoryName(dataset.categoryId) }}</span>
            <span>{{ dataset.sumberData }}</span>
            <span class="inline-flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#4e9090]" fill="none" viewBox="0 0 24 24"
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
