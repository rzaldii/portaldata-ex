<script setup lang="ts">
defineProps<{
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}>()
</script>

<template>
  <div
    class="mx-auto px-4 sm:px-6 lg:px-8 py-8"
    :class="{
      'max-w-3xl': maxWidth === 'sm',
      'max-w-5xl': maxWidth === 'md',
      'max-w-7xl': !maxWidth || maxWidth === 'lg',
      'max-w-[90rem]': maxWidth === 'xl',
      'max-w-full': maxWidth === 'full',
    }"
  >
    <slot />
  </div>
</template>
