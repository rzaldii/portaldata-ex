<script setup lang="ts">
import { ref, computed } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useCountUp } from '@/composables/useCountUp'

const props = defineProps<{
  value: number
  label: string
  suffix?: string
}>()

const el = ref<HTMLElement | null>(null)
const { isVisible } = useScrollReveal(el)
const targetValue = computed(() => props.value)
const { displayValue } = useCountUp(targetValue, isVisible)
</script>

<template>
  <div
    ref="el"
    class="text-center p-5 rounded-xl transition-all duration-300 reveal"
    :class="{ revealed: isVisible }"
    :style="{
      backgroundColor: 'var(--bg-surface)',
      border: '1px solid var(--border)',
    }"
  >
    <div class="text-3xl font-bold text-primary-700 mb-1">
      {{ displayValue }}<span v-if="suffix" class="text-lg ml-0.5">{{ suffix }}</span>
    </div>
    <div class="text-sm font-medium" style="color: var(--text-secondary);">{{ label }}</div>
  </div>
</template>
