<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'another'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>()
</script>

<template>
  <button
    :disabled="disabled"
    class="inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[
      {
        'bg-primary-700 text-white hover:bg-primary-800 active:bg-primary-900': variant === 'primary' || !variant,
        'text-primary-700 hover:bg-primary-50 dark:hover:bg-primary-950/30': variant === 'secondary',
        'border hover:border-primary-700 hover:text-primary-700': variant === 'outline',
        'hover:bg-[var(--bg-surface)]': variant === 'ghost',
        'bg-white/30 text-[#1a1a2e] border border-white/50 shadow-xl backdrop-blur-sm hover:bg-white/60 active:bg-white/50': variant === 'another',
      },
      { 
        'px-3 py-1.5 text-xs rounded-md': size === 'sm',
        'px-5 py-2.5 text-sm rounded-lg': size === 'md' || !size,
        'px-6 py-3 text-base rounded-lg': size === 'lg',
      },
    ]"
    :style="variant === 'outline' ? { borderColor: 'var(--border)', color: 'var(--text)' } : variant === 'ghost' ? { color: 'var(--text-secondary)' } : undefined"
  >
    <slot />
  </button>
</template>
