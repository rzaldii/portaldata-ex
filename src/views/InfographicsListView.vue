<script setup lang="ts">
import { onMounted, ref } from 'vue';
import PageContainer from '@/components/layout/PageContainer.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import InfographicCard from '@/components/infographic/InfographicCard.vue';
import InfographicModal from '@/components/infographic/InfographicModal.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getInfographics, type ApiInfographic, incrementInfographicViewCount } from '@/api/infographic.api';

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

async function handleCardClick(infographic: ApiInfographic) {
  selectedInfographic.value = infographic;
  isModalOpen.value = true;

  // Increment view count
  try {
    const newViewCount = await incrementInfographicViewCount(infographic.id);
    // Update local state
    const index = infographics.value.findIndex(i => i.id === infographic.id);
    if (index !== -1) {
      infographics.value[index].viewCount = newViewCount;
      // Also update the selected infographic for the modal
      if (selectedInfographic.value?.id === infographic.id) {
        selectedInfographic.value.viewCount = newViewCount;
      }
    }
  } catch (error) {
    console.error('Failed to increment view count:', error);
  }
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
    const imageUrl = infographic.imageUrls[0];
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
    window.open(infographic.imageUrls[0], '_blank');
  }
}

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Infografis' },
]
</script>

<template>
  <div class="min-h-[calc(100dvh-52px)]">
    <PageContainer>
      <AppBreadcrumb :items="breadcrumbs" />

      <div class="mb-8">
        <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-ink mb-2">
          Infografis
        </h1>
        <p class="text-sm text-[#6b6b65]">
          Eksplorasi publikasi visual data statistik sektoral, infografis pelayanan publik, dan capaian
          Kabupaten Malang dalam format poster interaktif.
        </p>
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
