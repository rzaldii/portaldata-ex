<script setup lang="ts">
defineProps<{
  message?: string
}>()

defineEmits<{
  retry: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
    <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 mb-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
    </svg>
    <p class="text-lg font-medium mb-2" style="color: var(--text);">
      Terjadi Kesalahan
    </p>
    <p class="text-sm mb-6" style="color: var(--text-muted);">
      {{ message || 'Data belum dapat dimuat. Silakan coba kembali.' }}
    </p>
    <button
      @click="$emit('retry')"
      class="px-5 py-2.5 text-sm font-medium rounded-lg bg-primary-700 text-white hover:bg-primary-800 transition-colors"
    >
      Coba Lagi
    </button>
  </div>
</template>
