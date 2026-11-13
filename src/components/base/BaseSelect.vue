<script setup lang="ts">
import { computed } from 'vue'

defineProps<{
  modelValue: string
  options: { value: string; label: string }[]
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()

const chevronSvg = computed(() => {
  const encoded = "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b6b65' stroke-width='2'%3e%3cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3e%3c/svg%3e"
  return `url("${encoded}")`
})
</script>

<template>
  <select
    :value="modelValue"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    class="w-full text-sm outline-none transition-colors duration-200 appearance-none cursor-pointer focus:ring-2 focus:ring-primary-700/20 focus:border-primary-700"
    :style="{
      backgroundColor: 'var(--card-bg)',
      color: 'var(--text)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-input)',
      padding: '0.625rem 2.5rem 0.625rem 1rem',
      backgroundImage: chevronSvg,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'right 0.75rem center',
      backgroundSize: '1rem',
    }"
  >
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</template>
