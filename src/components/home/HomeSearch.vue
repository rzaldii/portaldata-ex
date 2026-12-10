<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { datasets } from '@/data/datasets'
import { categories } from '@/data/categories'
import { agencies } from '@/data/agencies'

const searchQuery = ref('')
const isFocused = ref(false)
const searchContainer = ref<HTMLElement | null>(null)
const router = useRouter()

const normalizedQuery = computed(() =>
  searchQuery.value.trim().toLocaleLowerCase('id-ID'),
)

function getCategoryName(categoryId: string): string {
  return categories.find((category) => category.id === categoryId)?.name ?? 'Tanpa kategori'
}

function getAgencyName(agencyId: string): string {
  return agencies.find((agency) => agency.id === agencyId)?.name ?? 'OPD tidak tersedia'
}

const searchResults = computed(() => {
  if (!normalizedQuery.value) return []

  return datasets
    .filter((dataset) => {
      const category = getCategoryName(dataset.categoryId)
      const agency = getAgencyName(dataset.agencyId)

      const searchableValues = [
        dataset.title,
        dataset.summary,
        category,
        agency,
      ]

      return searchableValues.some((value) =>
        value.toLocaleLowerCase('id-ID').includes(normalizedQuery.value),
      )
    })
    .slice(0, 5)
})

function clearSearch() {
  searchQuery.value = ''
  isFocused.value = false
}

function submitSearch() {
  const query = searchQuery.value.trim()
  isFocused.value = false
  void router.push({ path: '/dataset', query: query ? { q: query } : {} })
}

function handleClickOutside(event: MouseEvent) {
  if (
    searchContainer.value &&
    !searchContainer.value.contains(event.target as Node)
  ) {
    isFocused.value = false
  }
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    isFocused.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <div
    ref="searchContainer"
    class="relative z-40"
  >
    <div
      class="relative flex h-[54px] items-center overflow-hidden rounded-[12px] border border-[#aec9c8] bg-white transition-colors duration-200"
      :class="isFocused
        ? 'ring-2 ring-[#4e9090]/20 border-[#4e9090]'
        : 'hover:border-[#4e9090]'"
    >
      <!-- Search Icon -->
      <div class="absolute left-[16px] flex items-center justify-center text-[#4e9090]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-[17px] w-[17px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
          />
        </svg>
      </div>

      <input
        v-model="searchQuery"
        type="text"
        autocomplete="off"
        aria-label="Cari dataset Kabupaten Malang"
        placeholder="Cari dataset Kabupaten Malang..."
        class="h-full w-full bg-transparent pl-[44px] pr-[112px] text-sm text-[#2d3340] outline-none placeholder:text-[#53696c]"
        @focus="isFocused = true"
        @keydown.enter.prevent="submitSearch"
      >

      <button
        type="button"
        class="absolute right-[6px] top-[5px] h-11 w-[86px] rounded-[8px] bg-[#ff5722] text-sm font-semibold text-[#10242a] transition-colors hover:bg-[#f24d19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10242a]"
        @click="submitSearch"
      >
        Cari
      </button>

      <!-- Clear Search -->
      <button
        v-if="searchQuery"
        type="button"
        class="absolute right-[98px] flex h-7 w-7 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        aria-label="Hapus pencarian"
        @click="clearSearch"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>

    <!-- Live Search Result -->
    <div
      v-if="isFocused && normalizedQuery"
      class="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
    >
      <div
        v-if="searchResults.length"
        class="max-h-[380px] overflow-y-auto"
      >
        <RouterLink
          v-for="dataset in searchResults"
          :key="dataset.id"
          :to="`/dataset/${dataset.slug}`"
          class="group flex items-center justify-between gap-4 border-b border-slate-100 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-primary-50"
          @click="clearSearch"
        >
          <div class="min-w-0">
            <h4
              class="mb-1 line-clamp-1 text-sm font-semibold text-[#1a1a2e] transition-colors group-hover:text-primary-700"
            >
              {{ dataset.title }}
            </h4>

            <div
              class="flex flex-wrap items-center gap-x-1.5 text-xs text-slate-500"
            >
              <span>{{ getCategoryName(dataset.categoryId) }}</span>

              <span class="text-slate-300">•</span>

              <span>{{ getAgencyName(dataset.agencyId) }}</span>
            </div>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-primary-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m9 18 6-6-6-6"
            />
          </svg>
        </RouterLink>
      </div>

      <!-- Empty Search -->
      <div
        v-else
        class="px-5 py-6 text-center"
      >
        <div
          class="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>

        <p class="text-sm font-medium text-slate-700">
          Dataset tidak ditemukan
        </p>

        <p class="mt-1 text-xs text-slate-500">
          Coba gunakan kata kunci yang berbeda.
        </p>
      </div>
    </div>
  </div>
</template>
