<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  currentPage: number
  totalItems: number
  perPage: number
  perPageOptions?: number[]
}>()

const emit = defineEmits<{
  'update:currentPage': [page: number]
  'update:perPage': [perPage: number]
}>()

const totalPages = computed(() => Math.ceil(props.totalItems / props.perPage))

const visiblePages = computed(() => {
  const pages: (number | '...')[] = []
  const total = totalPages.value
  const current = props.currentPage

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    if (current > 3) pages.push('...')
    const start = Math.max(2, current - 1)
    const end = Math.min(total - 1, current + 1)
    for (let i = start; i <= end; i++) pages.push(i)
    if (current < total - 2) pages.push('...')
    pages.push(total)
  }

  return pages
})

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    emit('update:currentPage', page)
  }
}

function changePerPage(event: Event) {
  const value = Number((event.target as HTMLSelectElement).value)
  emit('update:perPage', value)
  emit('update:currentPage', 1)
}
</script>

<template>
  <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
    <div class="flex items-center gap-3 text-sm" style="color: var(--text-muted);">
      <span>Menampilkan {{ Math.min((currentPage - 1) * perPage + 1, totalItems) }}–{{ Math.min(currentPage * perPage, totalItems) }} dari {{ totalItems }}</span>
      <select
        v-if="perPageOptions"
        :value="perPage"
        @change="changePerPage"
        class="text-xs px-2 py-1 outline-none cursor-pointer"
        :style="{
          backgroundColor: 'var(--bg)',
          color: 'var(--text)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-badge)',
        }"
      >
        <option v-for="opt in perPageOptions" :key="opt" :value="opt">{{ opt }} / halaman</option>
      </select>
    </div>

    <div class="flex items-center gap-1">
      <button
        :disabled="currentPage === 1"
        @click="goToPage(currentPage - 1)"
        class="w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--bg-surface)]"
        :style="{ color: 'var(--text-secondary)' }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <template v-for="page in visiblePages" :key="page">
        <button
          v-if="page !== '...'"
          @click="goToPage(page as number)"
          class="w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors"
          :class="page === currentPage
            ? 'bg-primary-700 text-white'
            : 'hover:bg-[var(--bg-surface)]'"
          :style="page !== currentPage ? { color: 'var(--text-secondary)' } : undefined"
        >
          {{ page }}
        </button>
        <span v-else class="w-9 h-9 flex items-center justify-center text-sm" style="color: var(--text-muted);">...</span>
      </template>

      <button
        :disabled="currentPage === totalPages"
        @click="goToPage(currentPage + 1)"
        class="w-9 h-9 flex items-center justify-center rounded-lg text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--bg-surface)]"
        :style="{ color: 'var(--text-secondary)' }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
