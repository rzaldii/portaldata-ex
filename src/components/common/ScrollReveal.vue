<script setup lang="ts">
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const el = ref<HTMLElement | null>(null)
const { isVisible } = useScrollReveal(el)
</script>

<template>
  <div ref="el" class="reveal" :class="{ revealed: isVisible }">
    <slot />
  </div>
</template>
