<script setup lang="ts">
import PageContainer from '@/components/layout/PageContainer.vue'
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
  <PageContainer>
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-8">
      <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-ink mb-2">
        Visualisasi Dashboard
      </h1>
      <p class="text-sm text-[#6b6b65]">
        Dashboard interaktif untuk eksplorasi dan analisis data visual.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ScrollReveal v-for="dash in dashboards" :key="dash.id">
        <DashboardCard :dashboard="dash" />
      </ScrollReveal>
    </div>
  </PageContainer>
</template>
