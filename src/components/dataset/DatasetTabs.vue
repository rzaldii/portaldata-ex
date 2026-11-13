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
  <div
    class="mb-6 flex flex-col gap-3 border-b border-[#d4d4d8] dark:border-[#30363d] sm:flex-row sm:items-center sm:justify-between">
    <div class="flex gap-0 overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        @click="$emit('update:activeTab', tab.id)"
        class="-mb-px shrink-0 border-b-2 px-4 py-3 text-sm transition-colors md:px-5"
        :class="activeTab === tab.id
          ? 'border-[#e84e20] font-bold text-[#171717] dark:text-white'
          : 'border-transparent font-medium text-[#71717a] hover:text-[#171717] dark:text-slate-400 dark:hover:text-slate-200'"
      >
        {{ tab.label }}
      </button>
    </div>

    <div v-if="$slots.actions" class="flex shrink-0 items-center pb-2 sm:pb-0">
      <slot name="actions" />
    </div>
  </div>
</template>
