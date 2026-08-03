<script setup lang="ts">
defineProps<{
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error'
}>()
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 text-xs font-medium"
    :class="{
      'bg-surface-100 text-surface-700 dark:bg-surface-800 dark:text-surface-300': !variant || variant === 'default',
      'bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-300': variant === 'primary',
      'bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-400': variant === 'success',
      'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400': variant === 'warning',
      'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400': variant === 'error',
    }"
    :style="{ borderRadius: 'var(--radius-badge)' }"
  >
    <slot />
  </span>
</template>
