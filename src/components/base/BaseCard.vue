<script setup lang="ts">
defineProps<{
  hoverable?: boolean
  clickable?: boolean
  padding?: boolean
}>()
</script>

<template>
  <div
    class="transition-all duration-200"
    :class="[
      hoverable ? 'hover:-translate-y-0.5' : '',
      clickable ? 'cursor-pointer' : '',
    ]"
    :style="{
      backgroundColor: 'var(--card-bg)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--card-shadow)',
      padding: padding !== false ? '1.25rem' : undefined,
    }"
    @mouseenter="($el as HTMLElement).style.boxShadow = hoverable ? 'var(--card-shadow-hover)' : 'var(--card-shadow)'; if (hoverable) ($el as HTMLElement).style.borderColor = 'var(--border-hover)'"
    @mouseleave="($el as HTMLElement).style.boxShadow = 'var(--card-shadow)'; ($el as HTMLElement).style.borderColor = 'var(--border)'"
  >
    <slot />
  </div>
</template>
