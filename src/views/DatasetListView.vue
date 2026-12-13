<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import DatasetFilterBar from '@/components/dataset/DatasetFilterBar.vue';
import DatasetCard from '@/components/dataset/DatasetCard.vue';
import BasePagination from '@/components/base/BasePagination.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getDatasets, getDatasetCategories } from '@/api/dataset.api';
import { isHiddenCategoryId, isHiddenCategoryName, isHiddenDatasetCategory } from '@/data/categories';
import { mapDataset } from '@/adapters/dataset.adapter';
import type { Dataset } from '@/types';

const datasets = ref<Dataset[]>([]);
const totalItems = ref(0);
const apiCategories = ref<{ id: number; nama: string; slug: string }[]>([]);

async function fetchCategories() {
  try {
    const res = await getDatasetCategories();
    if (res.success && res.data) {
      const rawCount = res.data.length;
      apiCategories.value = res.data.filter(category => !isHiddenCategoryId(category.id) && !isHiddenCategoryName(category.nama));
      if (import.meta.env.DEV) {
        console.info(`[Dataset] filter kategori 29/34 aktif: ${rawCount} -> ${apiCategories.value.length} kategori`, apiCategories.value.map(c => c.id));
      }
    }
  } catch (err) {
    console.error('Failed to fetch dataset categories:', err);
  }
}

async function fetchDatasets() {
  try {
    isLoading.value = true;

    const response = await getDatasets({
      page: page.value,
      perPage: perPage.value,
      search: q.value,
      tahun: year.value,
      category: isHiddenCategoryId(category.value) ? '' : category.value,
      sort: sort.value,
    });

    datasets.value = response.data
      .filter(item => !isHiddenDatasetCategory(item))
      .map((item) => mapDataset(item));

    if (import.meta.env.DEV) {
      console.info('[Dataset] item ditampilkan:', datasets.value.map(d => `${d.id} (${d.categoryName})`));
    }

    totalItems.value = response.meta.total;
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
}

const route = useRoute();
const router = useRouter();

const q = ref('');
const category = ref('');
const agency = ref('');
const year = ref('');
const sort = ref<string>('latest');
const page = ref(1);
const perPage = ref(15);
const isLoading = ref(true);

watch([page, perPage, q, year, category, sort], async () => {
  await fetchDatasets();
});

// Sync from URL on mount
onMounted(async () => {
  q.value = (route.query.q as string) || '';
  category.value = isHiddenCategoryId(route.query.category as string) ? '' : ((route.query.category as string) || '');
  agency.value = (route.query.agency as string) || '';
  year.value = (route.query.year as string) || '';
  sort.value = (route.query.sort as string) || 'latest';
  if (route.query.page) {
    page.value = parseInt(route.query.page as string, 10) || 1;
  }

  await fetchCategories();
  await fetchDatasets();
});

// Sync filters to URL
watch([q, category, agency, year, sort, page], () => {
  const query: Record<string, string> = {};
  if (q.value) query.q = q.value;
  if (category.value) query.category = category.value;
  if (agency.value) query.agency = agency.value;
  if (year.value) query.year = year.value;
  if (sort.value !== 'latest') query.sort = sort.value;
  if (page.value > 1) query.page = String(page.value);
  router.replace({ query });
});

// Reset page when filters change
watch([q, category, agency, year, sort], () => {
  page.value = 1;
});

const paginatedDatasets = computed(() => {
  return datasets.value;
});

function resetFilters() {
  q.value = '';
  category.value = '';
  agency.value = '';
  year.value = '';
  sort.value = 'latest';
  page.value = 1;
}

const breadcrumbs = [{ label: 'Beranda', to: '/' }, { label: 'Katalog Dataset' }];
</script>

<template>
  <PageContainer>
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-8">
      <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-ink mb-2">
        Katalog Dataset
      </h1>
      <p class="text-sm text-[#6b6b65]">
        Temukan dan unduh dataset publik yang tersedia di PortalData.
      </p>
    </div>

    <DatasetFilterBar v-model:q="q" v-model:category="category" v-model:agency="agency" v-model:year="year"
      v-model:sort="sort" :categories="apiCategories" @reset="resetFilters" />

    <LoadingState v-if="isLoading" type="cards" />

    <template v-else>
      <div v-if="paginatedDatasets.length > 0">
        <div class="grid grid-cols-1 xl:grid-cols-1 gap-4 mb-6">
          <DatasetCard v-for="ds in paginatedDatasets" :key="ds.id" :dataset="ds" />
        </div>

        <BasePagination v-model:current-page="page" v-model:per-page="perPage" :total-items="totalItems"
          :per-page-options="[15, 30, 50]" />
      </div>

      <EmptyState v-else message="Tidak ada dataset yang sesuai dengan filter." action-label="Reset Filter"
        @action="resetFilters" />
    </template>
  </PageContainer>
</template>
