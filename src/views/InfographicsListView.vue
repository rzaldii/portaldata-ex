<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import InfographicCard from '@/components/infographic/InfographicCard.vue';
import InfographicModal from '@/components/infographic/InfographicModal.vue';
import BasePagination from '@/components/base/BasePagination.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getInfographics, type ApiInfographic } from '@/api/infographic.api';

const route = useRoute();
const router = useRouter();

const infographics = ref<ApiInfographic[]>([]);
const totalItems = ref(0);
const isLoading = ref(true);

const search = ref((route.query.search as string) || '');
const category = ref((route.query.category as string) || '');
const page = ref(parseInt(route.query.page as string) || 1);
const perPage = ref(parseInt(route.query.perPage as string) || 12);
const perPageOptions = [12, 24, 48, 100];

const categories = [
  'Semua',
  'Kesehatan',
  'Pendidikan',
  'Pertanian',
  'Ekonomi',
  'Lingkungan',
  'Kependudukan',
  'Sosial',
];

// Modal state
const selectedInfographic = ref<ApiInfographic | null>(null);
const isModalOpen = ref(false);

async function fetchInfographics() {
  try {
    isLoading.value = true;
    const params: Record<string, string | number> = {
      page: page.value,
      perPage: perPage.value,
    };
    if (search.value) params.search = search.value;
    if (category.value && category.value !== 'Semua') params.category = category.value;

    const response = await getInfographics(params);
    infographics.value = response.data;
    totalItems.value = response.meta.total;
  } catch (error) {
    console.error('Failed to fetch infographics:', error);
    // Fallback to empty state
    infographics.value = [];
    totalItems.value = 0;
  } finally {
    isLoading.value = false;
  }
}

watch([page, perPage, search, category], () => {
  fetchInfographics();

  const query: Record<string, string> = {};
  if (search.value) query.search = search.value;
  if (category.value && category.value !== 'Semua') query.category = category.value;
  if (page.value > 1) query.page = String(page.value);
  if (perPage.value !== 12) query.perPage = String(perPage.value);

  router.replace({ query });
});

watch(search, () => {
  page.value = 1;
});

watch(category, () => {
  page.value = 1;
});

onMounted(() => {
  fetchInfographics();
});

// Event Handlers
function handleCardClick(infographic: ApiInfographic) {
  selectedInfographic.value = infographic;
  isModalOpen.value = true;
}

function handleModalClose() {
  isModalOpen.value = false;
  // Keep selectedInfographic for a moment for smooth transition
  setTimeout(() => {
    if (!isModalOpen.value) {
      selectedInfographic.value = null;
    }
  }, 200);
}

async function handleDownload(infographic: ApiInfographic) {
  try {
    // Download the first image by default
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
  <PageContainer>
    <div class="space-y-8">
      <!-- Header & Breadcrumb -->
      <div class="space-y-2">
        <AppBreadcrumb
          :items="[
            { label: 'Beranda', to: '/' },
            { label: 'Infografis' },
          ]"
        />
        <h1 class="text-2xl md:text-3xl font-bold mb-2" :style="{ color: 'var(--text)' }">
          Infografis
        </h1>
        <p class="text-sm" :style="{ color: 'var(--text-secondary)' }">
          Koleksi visualisasi data dan infografis Kabupaten Malang. Klik untuk melihat carousel gambar lengkap.
        </p>
      </div>

      <!-- Search & Filter Bar -->
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1 max-w-xl sm:max-w-none">
          <BaseInput
            v-model="search"
            placeholder="Cari infografis berdasarkan judul..."
            :icon="true"
          />
        </div>
        <div class="w-full sm:w-48">
          <BaseSelect
            v-model="category"
            :options="categories.map(c => ({ value: c, label: c }))"
            placeholder="Kategori"
          />
        </div>
      </div>

      <!-- Content -->
      <div v-if="isLoading" class="min-h-[400px] flex items-center justify-center">
        <LoadingState message="Memuat infografis..." />
      </div>

      <template v-else>
        <div v-if="infographics.length > 0" class="space-y-10">
          <!-- Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            <InfographicCard
              v-for="infographic in infographics"
              :key="infographic.id"
              :infographic="infographic"
              @click="handleCardClick"
              @download="handleDownload"
            />
          </div>

          <!-- Pagination -->
          <div class="pt-6 border-t border-slate-200 dark:border-slate-800">
            <BasePagination
              v-model:currentPage="page"
              v-model:perPage="perPage"
              :totalItems="totalItems"
              :perPageOptions="perPageOptions"
            />
          </div>
        </div>

        <div v-else class="min-h-[400px] flex items-center justify-center">
          <EmptyState
            title="Infografis Tidak Ditemukan"
            message="Maaf, infografis yang Anda cari tidak tersedia."
            @reset="search = ''; category = ''"
          />
        </div>
      </template>
    </div>

    <!-- Modal -->
    <InfographicModal
      :infographic="selectedInfographic"
      :is-open="isModalOpen"
      @close="handleModalClose"
    />
  </PageContainer>
</template>