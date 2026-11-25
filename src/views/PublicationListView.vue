<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import PublicationCard from '@/components/publication/PublicationCard.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getPublications, type ApiPublication } from '@/api/publication.api';
import BasePagination from '@/components/base/BasePagination.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import BaseInput from '@/components/base/BaseInput.vue';

const route = useRoute();
const router = useRouter();

const publications = ref<ApiPublication[]>([]);
const totalItems = ref(0);
const isLoading = ref(true);

const search = ref((route.query.search as string) || '');
const page = ref(parseInt(route.query.page as string) || 1);
const perPage = ref(parseInt(route.query.perPage as string) || 8);

async function fetchPublications() {
  try {
    isLoading.value = true;
    const response = await getPublications({
      page: page.value,
      perPage: perPage.value,
      search: search.value,
    });
    publications.value = response.data;
    totalItems.value = response.meta.total;
  } catch (error) {
    console.error('Failed to fetch publications:', error);
  } finally {
    isLoading.value = false;
  }
}

watch([page, perPage, search], () => {
  fetchPublications();

  const query: Record<string, string> = {};
  if (search.value) query.search = search.value;
  if (page.value > 1) query.page = String(page.value);
  if (perPage.value !== 8) query.perPage = String(perPage.value);

  router.replace({ query });
});

watch(search, () => {
  page.value = 1;
});

onMounted(() => {
  fetchPublications();
});

// Event Handlers
function handleCardClick(pub: ApiPublication) {
  // Pratinjau file PDF di tab baru
  window.open(pub.file_url, '_blank');
}

function handlePrint(pub: ApiPublication) {
  // Cetak dokumen dengan membuka window baru khusus print atau iframe blob
  const printWindow = window.open(pub.file_url, '_blank');
  if (printWindow) {
    printWindow.addEventListener('load', () => {
      setTimeout(() => {
        printWindow.print();
      }, 500);
    }, { once: true });
  } else {
    // Fallback jika popup diblokir
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = pub.file_url;
    document.body.appendChild(iframe);
    iframe.onload = () => {
      try {
        iframe.contentWindow?.print();
      } catch {
        window.open(pub.file_url, '_blank');
      }
    };
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 30000);
  }
}

function handleDownload(pub: ApiPublication) {
  // Membuka file di tab baru untuk diunduh/dilihat
  window.open(pub.file_url, '_blank');
}

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Daftar Publikasi' },
]

</script>

<template>
  <div class="min-h-[calc(100dvh-52px)]">
    <PageContainer>
        <AppBreadcrumb :items="breadcrumbs" />

        <div class="mb-8">
          <h1 class="font-display text-[32px] md:text-[40px] leading-[1.2] tracking-[-0.8px] text-ink mb-2">
            Daftar Publikasi
          </h1>
          <p class="text-sm text-[#6b6b65]">
            Temukan dan unduh dokumen publikasi resmi Kabupaten Malang.
          </p>
        </div>

        <!-- Search -->
        <div class="my-6 w-full max-w-[672px]">
          <BaseInput
            v-model="search"
            placeholder="Cari dokumen publikasi Kabupaten Malang"
            :icon="true"
          />
        </div>

      <!-- Content -->
      <div v-if="isLoading" class="min-h-[400px]">
        <LoadingState type="cards" />
      </div>

      <template v-else>
        <div v-if="publications.length > 0">
          <!-- Grid 4 cards per row -->
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
            <PublicationCard
              v-for="pub in publications"
              :key="pub.id"
              :publication="pub"
              @click="handleCardClick"
              @print="handlePrint"
              @download="handleDownload"
            />
          </div>

          <!-- Pagination -->
          <BasePagination
            v-if="totalItems > 0"
            v-model:current-page="page"
            v-model:per-page="perPage"
            :total-items="totalItems"
            :per-page-options="[8, 20, 50, 100]"
          />
        </div>

        <div v-else class="flex min-h-[400px] items-center justify-center">
          <EmptyState
            message="Publikasi tidak ditemukan."
            action-label="Hapus pencarian"
            @action="search = ''"
          />
        </div>
      </template>
    </PageContainer>
  </div>
</template>
