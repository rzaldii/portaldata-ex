<script setup lang="ts">
import BaseSkeleton from '@/components/base/BaseSkeleton.vue'

defineProps<{
  type?: 'cards' | 'table' | 'detail'
}>()
</script>

<template>
  <!-- Card skeletons -->
  <div v-if="type === 'cards' || !type" class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div v-for="i in 6" :key="i" class="p-5 rounded-xl" :style="{ border: '1px solid var(--border)', backgroundColor: 'var(--card-bg)' }">
      <div class="flex gap-4">
        <BaseSkeleton width="120px" height="80px" />
        <div class="flex-1 space-y-3">
          <BaseSkeleton height="1.25rem" width="75%" />
          <BaseSkeleton height="0.75rem" width="50%" />
          <BaseSkeleton height="0.75rem" width="40%" />
        </div>
      </div>
    </div>
  </div>

  <!-- Table skeleton -->
  <div v-else-if="type === 'table'" class="space-y-3">
    <BaseSkeleton height="2.5rem" />
    <BaseSkeleton v-for="i in 8" :key="i" height="2.25rem" />
  </div>

  <!-- Detail skeleton -->
  <div v-else-if="type === 'detail'" class="space-y-6">
    <BaseSkeleton height="2rem" width="60%" />
    <BaseSkeleton height="1rem" width="40%" />
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <BaseSkeleton v-for="i in 4" :key="i" height="5rem" />
    </div>
    <BaseSkeleton height="20rem" />
  </div>
</template>
