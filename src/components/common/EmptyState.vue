<script setup lang="ts">
defineProps<{
  message?: string
  actionLabel?: string
}>()

defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
    <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 mb-4" style="color: var(--text-muted);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
      <path stroke-linecap="round" stroke-linejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
    </svg>
    <p class="text-lg font-medium mb-2" style="color: var(--text);">
      {{ message || 'Tidak ada data ditemukan' }}
    </p>
    <p class="text-sm mb-6" style="color: var(--text-muted);">
      Tidak ada dataset yang sesuai dengan filter.
    </p>
    <button
      v-if="actionLabel"
      @click="$emit('action')"
      class="px-5 py-2.5 text-sm font-medium rounded-lg bg-primary-700 text-white hover:bg-primary-800 transition-colors"
    >
      {{ actionLabel }}
    </button>
  </div>
</template>
