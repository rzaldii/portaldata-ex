<script setup lang="ts">
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import DashboardCard from '@/components/dashboard/DashboardCard.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import { dashboards } from '@/data/dashboards'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Visualisasi Dashboard' },
]
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 mb-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-8">
      <h1 class="text-2xl md:text-3xl font-bold mb-2" style="color: var(--text);">Visualisasi Dashboard</h1>
      <p class="text-sm" style="color: var(--text-secondary);">
        Dashboard interaktif untuk eksplorasi dan analisis data visual.
      </p>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
      <ScrollReveal v-for="dash in dashboards" :key="dash.id">
        <DashboardCard :dashboard="dash" />
      </ScrollReveal>
    </div>
  </div>
</template>
