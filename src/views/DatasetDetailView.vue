<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import DatasetSummary from '@/components/dataset/DatasetSummary.vue';
import DatasetTabs from '@/components/dataset/DatasetTabs.vue';
import DatasetTable from '@/components/dataset/DatasetTable.vue';
import DatasetMetadataKegiatan from '@/components/dataset/DatasetMetadataKegiatan.vue';
import DatasetMetadataVariabel from '@/components/dataset/DatasetMetadataVariabel.vue';
import DatasetMetadataIndikator from '@/components/dataset/DatasetMetadataIndikator.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import ErrorState from '@/components/common/ErrorState.vue';
import { getDatasetDetail, getDatasetTable } from '@/api/dataset.api';
import { mapDataset } from '@/adapters/dataset.adapter';
import { generateChartConfig } from '@/adapters/chart.adapter';
import { getMetadataTemplate } from '@/data/metadataTemplate';
import { useDownload } from '@/composables/useDownload';
import type { Dataset, FullMetadata } from '@/types';

type TabId = 'tabel' | 'kegiatan' | 'variabel' | 'indikator';

const route = useRoute();
const activeTab = ref<TabId>('tabel');
const isLoading = ref(true);
const dataset = ref<Dataset | null>(null);
const rows = ref<Record<string, string | number>[]>([]);
const chartConfig = ref<any>(null);
const fullMetadata = ref<FullMetadata | null>(null);

const { downloadFullMetadataPDF } = useDownload();

const isMetadataTabActive = computed(() => ['kegiatan', 'variabel', 'indikator'].includes(activeTab.value));

async function fetchDataset() {
  try {
    const slug = route.params.slug as string;

    const [detailResponse, tableResponse] = await Promise.all([
      getDatasetDetail(slug),
      getDatasetTable(slug),
    ]);

    const totalRows = tableResponse.data?.total ?? tableResponse.data?.rows?.length ?? 0;

    dataset.value = mapDataset(detailResponse.data, totalRows);
    rows.value = tableResponse.data.rows;
    chartConfig.value = generateChartConfig(tableResponse.data.columns);

    if (dataset.value) {
      dataset.value.columns = tableResponse.data.columns;
      fullMetadata.value = getMetadataTemplate(
        dataset.value.title,
        detailResponse.data?.tahun ?? dataset.value.releaseDate?.slice(0, 4) ?? ''
      );
    }
  } catch (error) {
    console.error(error);
    dataset.value = null;
    fullMetadata.value = null;
  } finally {
    isLoading.value = false;
  }
}

const breadcrumbs = computed(() => [
  {
    label: 'Beranda',
    to: '/',
  },
  {
    label: 'Dataset',
    to: '/dataset',
  },
  {
    label: dataset.value?.title ?? '...',
  },
]);

const tabs = [
  {
    id: 'tabel',
    label: 'Tabel',
  },
  {
    id: 'kegiatan',
    label: 'Metadata Kegiatan',
  },
  {
    id: 'variabel',
    label: 'Metadata Variabel',
  },
  {
    id: 'indikator',
    label: 'Metadata Indikator',
  },
];

function formatDate(date: string) {
  if (!date) return '-';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  });
}

function handleDownloadPDF() {
  if (!fullMetadata.value || !dataset.value) return;
  downloadFullMetadataPDF(fullMetadata.value, dataset.value.title);
}

onMounted(fetchDataset);
</script>

<template>
  <div class="min-h-[calc(100dvh-52px)] bg-[#e8e7e4] dark:bg-[#0d1117]">
    <PageContainer>
      <LoadingState v-if="isLoading" type="detail" />

      <ErrorState v-else-if="!dataset" message="Dataset tidak ditemukan." @retry="$router.push('/dataset')" />

      <template v-else>
        <AppBreadcrumb :items="breadcrumbs" />

        <!-- Header -->
        <div class="mb-6">
          <h1 class="font-display text-[30px] leading-9 tracking-[-0.75px] text-[#171717] dark:text-slate-100">
            {{ dataset.title }}
          </h1>

          <div class="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-5">
            <!-- <span class="inline-flex items-center gap-1.5 text-[#404040] dark:text-slate-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-[#4e9090]" fill="none" viewBox="0 0 24 24"
                stroke="currentColor" stroke-width="1.6">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              {{ dataset.sumberData }}
            </span> -->
            <span class="text-[#525252] dark:text-slate-400">Rilis: {{ formatDate(dataset.releaseDate) }}</span>
            <span class="text-[#525252] dark:text-slate-400">Diperbarui: {{ formatDate(dataset.updatedAt) }}</span>
            <span class="text-[#525252] dark:text-slate-400">Frekuensi: {{ dataset.frequency }}</span>
          </div>
        </div>

        <!-- Summary Stats -->
        <DatasetSummary :statistics="dataset.summaryStatistics" />

        <!-- Tabs with Right Action (Download PDF) aligned on Y-axis -->
        <DatasetTabs :active-tab="activeTab" :tabs="tabs" @update:active-tab="activeTab = $event as TabId">
          <template #actions>
            <Transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-100 ease-in"
              leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
              <button v-if="isMetadataTabActive" type="button"
                class="inline-flex items-center gap-2 rounded-md border border-[#d4d4d8] bg-white px-3.5 py-2 text-sm font-medium text-[#3f3f46] shadow-sm transition-colors hover:bg-[#f8f9fa] dark:border-[#30363d] dark:bg-[#161b22] dark:text-slate-200 dark:hover:bg-[#21262d]"
                @click="handleDownloadPDF">
                <img src="/images/pdf.png" class="h-4 w-4 object-contain" alt="Download PDF" />
                Unduh Semua Metadata (PDF)
              </button>
            </Transition>
          </template>
        </DatasetTabs>

        <!-- Tab Content -->
        <div>
          <DatasetTable v-if="activeTab === 'tabel'" :rows="rows" :columns="dataset.columns" :title="dataset.title" />
          <DatasetMetadataKegiatan v-else-if="activeTab === 'kegiatan' && fullMetadata"
            :kegiatan="fullMetadata.kegiatan" />
          <DatasetMetadataVariabel v-else-if="activeTab === 'variabel' && fullMetadata"
            :variabel="fullMetadata.variabel" />
          <DatasetMetadataIndikator v-else-if="activeTab === 'indikator' && fullMetadata"
            :indikator="fullMetadata.indikator" />
        </div>
      </template>
    </PageContainer>
  </div>
</template>
