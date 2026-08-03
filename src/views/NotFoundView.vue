<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
    <div class="text-8xl font-bold text-primary-700 mb-4">404</div>
    <h1 class="text-2xl font-bold mb-3" style="color: var(--text);">Halaman Tidak Ditemukan</h1>
    <p class="text-sm mb-8 max-w-md" style="color: var(--text-secondary);">
      Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
    </p>
    <RouterLink to="/">
      <BaseButton variant="primary" size="lg">Kembali ke Beranda</BaseButton>
    </RouterLink>
  </div>
</template>
