<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface BreadcrumbItem {
  label: string
  to?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="mb-4">
    <ol class="flex items-center gap-1.5 text-sm" style="color: var(--text-muted);">
      <li v-for="(item, index) in items" :key="index" class="flex items-center gap-1.5">
        <svg v-if="index > 0" xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <RouterLink
          v-if="item.to"
          :to="item.to"
          class="transition-colors hover:text-primary-700"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else style="color: var(--text);" class="font-medium">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
