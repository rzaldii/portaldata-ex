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
import { getDatasets } from '@/api/dataset.api';
import { mapDataset } from '@/adapters/dataset.adapter';
import type { Dataset } from '@/types';
import { categories } from '@/data/categories';
import { agencies } from '@/data/agencies';
import type { SortOrder } from '@/types';

const datasets = ref<Dataset[]>([]);
const totalItems = ref(0);

async function fetchDatasets() {
  try {
    isLoading.value = true;

    const response = await getDatasets({
      page: page.value,
      perPage: perPage.value,
      search: q.value,
      tahun: year.value,
      sort: sort.value,
    });

    datasets.value = response.data.map((item) => mapDataset(item));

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

watch([page, perPage, q, year, sort], async () => {
  await fetchDatasets();
});

// Sync from URL on mount
onMounted(async () => {
  q.value = (route.query.q as string) || '';
  category.value = (route.query.category as string) || '';
  agency.value = (route.query.agency as string) || '';
  year.value = (route.query.year as string) || '';
  sort.value = (route.query.sort as string) || 'latest';
  if (route.query.page) {
    page.value = parseInt(route.query.page as string, 10) || 1;
  }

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

const filteredDatasets = computed(() => {
  let result = [...datasets.value];

  if (q.value) {
    const search = q.value.toLowerCase();
    result = result.filter(
      (d) => d.title.toLowerCase().includes(search) || d.summary.toLowerCase().includes(search)
    );
  }

  if (category.value) {
    const cat = categories.find((c) => c.slug === category.value);
    if (cat) result = result.filter((d) => d.categoryId === cat.id);
  }

  if (agency.value) {
    const ag = agencies.find((a) => a.slug === agency.value);
    if (ag) result = result.filter((d) => d.agencyId === ag.id);
  }

  if (year.value) {
    const y = Number(year.value);
    result = result.filter((d) => d.availableYears.includes(y));
  }

  switch (sort.value as SortOrder) {
    case 'latest':
      result.sort((a, b) => {
        const yearDiff = Number(b.availableYears[0] || 0) - Number(a.availableYears[0] || 0);
        if (yearDiff !== 0) return yearDiff;
        const timeDiff = new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        if (timeDiff !== 0) return timeDiff;
        return Number(b.id) - Number(a.id);
      });
      break;
    case 'oldest':
      result.sort((a, b) => {
        const yearDiff = Number(a.availableYears[0] || 0) - Number(b.availableYears[0] || 0);
        if (yearDiff !== 0) return yearDiff;
        const timeDiff = new Date(a.releaseDate).getTime() - new Date(b.releaseDate).getTime();
        if (timeDiff !== 0) return timeDiff;
        return Number(a.id) - Number(b.id);
      });
      break;
    case 'az':
      result.sort((a, b) => a.title.localeCompare(b.title, 'id'));
      break;
    case 'za':
      result.sort((a, b) => b.title.localeCompare(a.title, 'id'));
      break;
  }

  return result;
});

const paginatedDatasets = computed(() => {
  return filteredDatasets.value;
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

    <div class="mb-6">
      <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-[#2d3340] mb-2">
        Dataset
      </h1>
      <p class="text-[15px] text-[#6b6b65]">
        Temukan dan unduh dataset publik yang tersedia di PortalData.
      </p>
    </div>

    <DatasetFilterBar v-model:q="q" v-model:category="category" v-model:agency="agency" v-model:year="year"
      v-model:sort="sort" @reset="resetFilters" />

    <LoadingState v-if="isLoading" type="cards" />

    <template v-else>
      <div v-if="paginatedDatasets.length > 0">
        <div class="grid grid-cols-1 md:grid-cols-1 gap-4 mb-6">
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
