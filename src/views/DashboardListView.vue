<script setup lang="ts">
import { ref, onMounted } from 'vue';
import PageContainer from '@/components/layout/PageContainer.vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import DashboardCard from '@/components/dashboard/DashboardCard.vue'
import ScrollReveal from '@/components/common/ScrollReveal.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { getDashboards } from '@/api/dashboard.api';
import type { DashboardApi } from '@/api/dashboard.api';

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Visualisasi Dashboard' },
]

const dashboards = ref<DashboardApi[]>([]);
const isLoading = ref(true);
const error = ref<string | null>(null);

const retry = () => {
  window.location.reload();
};

onMounted(async () => {
  isLoading.value = true;
  error.value = null;
  try {
    const response = await getDashboards({ status: 'true', perPage: '100' });
    dashboards.value = response.data.filter((d) => d.status === true);
  } catch (err: any) {
    error.value = err.response?.data?.message ?? 'Gagal memuat dashboard';
    console.error('Error fetching dashboards:', err);
  } finally {
    isLoading.value = false;
  }
});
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

    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <LoadingState v-for="i in 6" :key="i" type="cards" />
    </div>

    <div v-else-if="error" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ErrorState :message="error" @retry="retry" />
    </div>

    <div v-else-if="dashboards.length === 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <EmptyState message="Tidak ada dashboard yang tersedia" />
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ScrollReveal v-for="dash in dashboards" :key="dash.id">
        <DashboardCard :dashboard="dash" />
      </ScrollReveal>
    </div>
  </PageContainer>
</template>
