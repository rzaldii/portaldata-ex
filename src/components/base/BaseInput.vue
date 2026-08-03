<script setup lang="ts">
defineProps<{
  modelValue: string
  placeholder?: string
  icon?: boolean
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="relative">
    <svg
      v-if="icon"
      xmlns="http://www.w3.org/2000/svg"
      class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="2"
      :style="{ color: 'var(--text-muted)' }"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
    <input
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      class="w-full text-sm outline-none transition-colors duration-200 focus:ring-2 focus:ring-primary-700/20 focus:border-primary-700"
      :class="icon ? 'pl-10 pr-4' : 'px-4'"
      :style="{
        backgroundColor: 'var(--bg)',
        color: 'var(--text)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-input)',
        padding: icon ? undefined : '0.625rem 1rem',
        paddingTop: '0.625rem',
        paddingBottom: '0.625rem',
      }"
    />
  </div>
</template>
