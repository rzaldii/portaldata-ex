<script setup lang="ts">
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'

defineProps<{
  filters: {
    modelValue: string
    options: { value: string; label: string }[]
  }[]
}>()

defineEmits<{
  'update:filter': [index: number, value: string]
  reset: []
}>()
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
    <BaseSelect
      v-for="(filter, i) in filters"
      :key="i"
      :model-value="filter.modelValue"
      :options="filter.options"
      @update:model-value="$emit('update:filter', i, $event)"
    />
    <BaseButton variant="outline" @click="$emit('reset')" class="w-full">Reset Filter</BaseButton>
  </div>
</template>
