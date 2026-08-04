<script setup lang="ts">
import BaseCard from '@/components/base/BaseCard.vue'

defineProps<{
  distribution: [string, number][]
  total: number
}>()
</script>

<template>
  <BaseCard>
    <div class="px-4 py-4">
      <h3 class="text-base font-semibold mb-4" style="color: var(--text);">Distribusi Jenis Usaha</h3>
      <div class="space-y-3">
        <div v-for="[jenis, count] in distribution" :key="jenis" class="flex items-center gap-3">
          <span class="text-sm w-36 shrink-0" style="color: var(--text-secondary);">{{ jenis }}</span>
          <div class="flex-1 h-6 rounded" :style="{ backgroundColor: 'var(--bg-surface)' }">
            <div
              class="h-full rounded bg-primary-700 transition-all duration-500"
              :style="{ width: `${(count / total) * 100}%`, minWidth: '4px' }"
            />
          </div>
          <span class="text-sm font-medium w-10 text-right" style="color: var(--text);">{{ count }}</span>
        </div>
      </div>
    </div>
  </BaseCard>
</template>
