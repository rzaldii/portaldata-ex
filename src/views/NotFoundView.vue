<script setup lang="ts">
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/base/BaseButton.vue'
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
    <div class="font-display text-8xl text-[#e84e20] mb-4">404</div>
    <h1 class="font-display text-3xl text-[#2d3340] mb-3">Halaman Tidak Ditemukan</h1>
    <p class="text-sm mb-8 max-w-md text-[#6b6b65]">
      Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
    </p>
    <RouterLink to="/">
      <BaseButton variant="primary" size="lg">Kembali ke Beranda</BaseButton>
    </RouterLink>
  </div>
</template>
