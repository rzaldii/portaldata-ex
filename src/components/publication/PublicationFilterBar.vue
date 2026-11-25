<script setup lang="ts">
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { computed } from 'vue'

const props = defineProps<{
  q: string
  sort: string
}>()

const emit = defineEmits<{
  'update:q': [value: string]
  'update:sort': [value: string]
  reset: []
}>()

const sortOptions = [
  { value: 'latest', label: 'Terbaru' },
  { value: 'oldest', label: 'Terlama' },
  { value: 'az', label: 'Judul A–Z' },
  { value: 'za', label: 'Judul Z–A' },
]

const hasActiveFilters = computed(() =>
  props.q || props.sort !== 'latest'
)
</script>

<template>
  <div class="p-4 rounded-xl mb-6 space-y-3" :style="{
    backgroundColor: 'var(--bg-surface)',
    border: '1px solid var(--border)',
  }">
    <BaseInput :model-value="q" @update:model-value="emit('update:q', $event)" placeholder="Cari publikasi..." :icon="true" />
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div class="sm:col-span-2" />
      <BaseSelect :model-value="sort" @update:model-value="emit('update:sort', $event)" :options="sortOptions" />
    </div>
    <div v-if="hasActiveFilters" class="flex justify-end">
      <BaseButton variant="ghost" size="sm" @click="emit('reset')">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Reset Filter
      </BaseButton>
    </div>
  </div>
</template>