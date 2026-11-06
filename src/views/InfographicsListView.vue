<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import InfographicCard from '@/components/infographic/InfographicCard.vue';
import InfographicModal from '@/components/infographic/InfographicModal.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getInfographics, type ApiInfographic } from '@/api/infographic.api';

const infographics = ref<ApiInfographic[]>([]);
const isLoading = ref(true);

// Modal state
const selectedInfographic = ref<ApiInfographic | null>(null);
const isModalOpen = ref(false);

async function fetchInfographics() {
  try {
    isLoading.value = true;
    const response = await getInfographics({ perPage: 100 });
    infographics.value = response.data;
  } catch (error) {
    console.error('Failed to fetch infographics:', error);
    infographics.value = [];
  } finally {
    isLoading.value = false;
  }
}

onMounted(fetchInfographics);

function handleCardClick(infographic: ApiInfographic) {
  selectedInfographic.value = infographic;
  isModalOpen.value = true;
}

function handleModalClose() {
  isModalOpen.value = false;
  // Keep selectedInfographic briefly for a smooth close transition
  setTimeout(() => {
    if (!isModalOpen.value) {
      selectedInfographic.value = null;
    }
  }, 200);
}

async function handleDownload(infographic: ApiInfographic) {
  try {
    const imageUrl = infographic.image_urls[0];
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${infographic.title.replace(/\s+/g, '_')}.jpg`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (error) {
    console.error('Download failed:', error);
    // Fallback: open in new tab
    window.open(infographic.image_urls[0], '_blank');
  }
}
</script>

<template>
  <div class="min-h-[calc(100dvh-52px)] bg-[#e8e7e4] dark:bg-[#0d1117]">
    <PageContainer maxWidth="lg">
      <!-- Breadcrumb + page header -->
      <div class="px-4 pb-6 pt-6">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2">
          <RouterLink
            to="/"
            class="text-sm leading-5 text-[#6b6b65] transition-colors hover:text-[#2d3340] dark:text-slate-400 dark:hover:text-slate-200"
          >
            Beranda
          </RouterLink>
          <svg class="h-[7.5px] w-[4.5px] text-[#6b6b65] dark:text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
          <span class="text-sm font-medium leading-5 text-[#2d3340] dark:text-slate-100">Infografis</span>
        </nav>
        <div class="mt-6 flex flex-col gap-2 pb-6">
          <h1 class="font-display text-[40px] leading-[48px] tracking-[-0.8px] text-[#2d3340] dark:text-slate-100">
            Infografis
          </h1>
          <p class="text-[15px] leading-6 text-[#6b6b65] dark:text-slate-400">
            Eksplorasi publikasi visual data statistik sektoral, infografis pelayanan publik, dan capaian
            Kabupaten Malang dalam format poster interaktif.
          </p>
        </div>
      </div>

      <!-- Content -->
      <div v-if="isLoading" class="min-h-[400px]">
        <LoadingState type="cards" />
      </div>

      <div
        v-else-if="infographics.length > 0"
        class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <InfographicCard
          v-for="infographic in infographics"
          :key="infographic.id"
          :infographic="infographic"
          @click="handleCardClick"
          @download="handleDownload"
        />
      </div>

      <div v-else class="flex min-h-[400px] items-center justify-center">
        <EmptyState message="Belum ada infografis yang dipublikasikan." />
      </div>
    </PageContainer>

    <!-- Detail modal -->
    <InfographicModal
      :infographic="selectedInfographic"
      :is-open="isModalOpen"
      @close="handleModalClose"
    />
  </div>
</template>
