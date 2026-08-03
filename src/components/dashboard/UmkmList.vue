<script setup lang="ts">
import type { UmkmPoint } from '@/types'

defineProps<{
  points: UmkmPoint[]
  selectedPointId: string | null
}>()

const emit = defineEmits<{
  'select-point': [point: UmkmPoint]
}>()
</script>

<template>
  <div
    class="rounded-xl overflow-hidden overflow-y-auto"
    :style="{ border: '1px solid var(--border)', maxHeight: '500px', backgroundColor: 'var(--card-bg)' }"
  >
    <div
      class="px-4 py-3 font-semibold text-sm sticky top-0 z-10"
      :style="{ backgroundColor: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', color: 'var(--text)' }"
    >
      Daftar UMKM ({{ points.length }})
    </div>
    <div v-if="points.length === 0" class="p-8 text-center text-sm" style="color: var(--text-muted);">
      Tidak ada UMKM yang sesuai.
    </div>
    <button
      v-for="point in points"
      :key="point.id"
      @click="emit('select-point', point)"
      class="w-full text-left px-4 py-3 text-sm transition-colors hover:bg-[var(--bg-surface)]"
      :class="selectedPointId === point.id ? 'bg-primary-50 dark:bg-primary-950/20' : ''"
      :style="{ borderBottom: '1px solid var(--border)' }"
    >
      <div class="font-medium" style="color: var(--text);">{{ point.name }}</div>
      <div class="text-xs mt-0.5" style="color: var(--text-muted);">
        {{ point.jenisUsaha }} &bull; {{ point.skalaUsaha }} &bull; {{ point.kecamatan }}
      </div>
    </button>
  </div>
</template>
