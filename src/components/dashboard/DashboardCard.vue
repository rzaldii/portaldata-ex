<script setup lang="ts">
import type { Dashboard } from '@/types'
import BaseCard from '@/components/base/BaseCard.vue'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  dashboard: Dashboard
}>()

const previews: Record<string, { label: string; icon: 'cart' | 'chart' | 'tag' }> = {
  'katalog-produk-umkm': { label: 'Preview Katalog Produk', icon: 'cart' },
  'data-stunting': { label: 'Preview Statistik Kesehatan', icon: 'chart' },
  'harga-komoditas': { label: 'Preview Tren Komoditas', icon: 'tag' },
}

const preview = previews[props.dashboard.slug] ?? { label: 'Preview Dashboard', icon: 'chart' as const }

const isExternal = computed(() => Boolean(props.dashboard.externalUrl))

const linkProps = computed(() => {
  if (isExternal.value) {
    return {
      href: props.dashboard.externalUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
    }
  }
  return { to: props.dashboard.route }
})

const Tag = computed(() => (isExternal.value ? 'a' : RouterLink))
</script>

<template>
  <component :is="Tag" v-bind="linkProps" class="block">
    <BaseCard hoverable clickable :padding="false" class="overflow-hidden">
      <div class="h-64 border-b border-[#e8e7e4] bg-[#f2f1ef]">
        <img
          v-if="dashboard.imageUrl"
          :src="dashboard.imageUrl"
          :alt="dashboard.title"
          class="h-full w-full object-cover"
        />
        <div v-else class="flex h-full flex-col items-center justify-center gap-2">
          <svg v-if="preview.icon === 'cart'" xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
          <svg v-else-if="preview.icon === 'tag'" xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6z" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#4e9090]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
          <span class="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4e9090]">{{ preview.label }}</span>
        </div>
      </div>
      <div class="p-5">
        <h2 class="font-display text-xl leading-7 text-[#2d3340] mb-1.5">{{ dashboard.title }}</h2>
        <p class="text-sm text-[#6b6b65] mb-4 line-clamp-2">{{ dashboard.description }}</p>
        <div class="flex items-center justify-end border-t border-[#e8e7e4] pt-3">
          <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e84e20]">
            Buka Dashboard
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </BaseCard>
  </component>
</template>
