<script setup lang="ts">
defineProps<{
  activeTab: string;
  tabs: { id: string; label: string }[];
}>();

defineEmits<{
  'update:activeTab': [value: string];
}>();
</script>

<template>
  <div class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" :style="{ borderBottom: '1px solid var(--border)' }">
    <div class="flex gap-0 overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        @click="$emit('update:activeTab', tab.id)"
        class="px-4 md:px-5 py-3 text-sm font-medium transition-colors relative shrink-0"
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

    <div v-if="$slots.actions" class="flex items-center pb-2 sm:pb-0 shrink-0">
      <slot name="actions" />
    </div>
  </div>
</template>
