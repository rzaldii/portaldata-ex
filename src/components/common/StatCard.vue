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
    class="bg-white/30 text-[#1a1a2e] border border-white/50 shadow-xl backdrop-blur-xs hover:bg-white/60 active:bg-white/50 text-center p-4  rounded-xl transition-all duration-300 reveal"
    :class="{ revealed: isVisible }"
  >
    <div class="text-2xl font-bold mb-1" style="color: var(--text);">
      {{ displayValue }}<span v-if="suffix" class="text-lg ml-0.5">{{ suffix }}</span>
    </div>
    <div class="text-xs font-medium" style="color: var(--text-secondary);">{{ label }}</div>
  </div>
</template>
