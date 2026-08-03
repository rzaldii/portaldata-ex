<script setup lang="ts">
defineProps<{
  activeTab: string
  tabs: { id: string; label: string }[]
}>()

defineEmits<{
  'update:activeTab': [value: string]
}>()
</script>

<template>
  <div class="mb-6" :style="{ borderBottom: '1px solid var(--border)' }">
    <div class="flex gap-0">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="$emit('update:activeTab', tab.id)"
        class="px-5 py-3 text-sm font-medium transition-colors relative"
        :class="activeTab === tab.id ? 'text-primary-700' : 'hover:text-primary-700 cursor-pointer'"
        :style="{ color: activeTab !== tab.id ? 'var(--text-muted)' : undefined }"
      >
        {{ tab.label }}
        <span
          v-if="activeTab === tab.id"
          class="absolute bottom-0 left-2 right-2 h-0.5 bg-primary-700 rounded-full"
        />
      </button>
    </div>
  </div>
</template>
