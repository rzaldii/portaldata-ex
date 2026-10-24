<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';
import PublicationCard from '@/components/publication/PublicationCard.vue';
import BasePagination from '@/components/base/BasePagination.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getPublications, type ApiPublication } from '@/api/publication.api';

const route = useRoute();
const router = useRouter();

const publications = ref<ApiPublication[]>([]);
const totalItems = ref(0);
const isLoading = ref(true);

const search = ref((route.query.search as string) || '');
const page = ref(parseInt(route.query.page as string) || 1);
const perPage = ref(parseInt(route.query.perPage as string) || 8);
const perPageOptions = [8, 20, 40, 100];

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
  if (perPage.value !== 20) query.perPage = String(perPage.value);
  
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

function handleDrive(pub: ApiPublication) {
  // Buka dialog/tab Google Drive Viewer / Save to Drive resmi
  const driveUrl = `https://drive.google.com/viewer?url=${encodeURIComponent(pub.file_url)}`;
  window.open(driveUrl, '_blank', 'noopener,noreferrer');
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

async function handleDownload(pub: ApiPublication) {
  // Membuka file di page/tab baru untuk diunduh/dilihat tanpa mengganti halaman saat ini
  window.open(pub.file_url, '_blank');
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
            { label: 'Publikasi' },
          ]"
        />
        <h1 class="text-2xl md:text-3xl font-bold mb-2" :style="{ color: 'var(--text)' }">
          Daftar Publikasi
        </h1>
        <p class="text-sm" :style="{ color: 'var(--text-secondary)' }">
          Temukan berbagai laporan dan publikasi statistik sektoral Kabupaten Malang.
        </p>
      </div>

      <!-- Search Bar (1/2 page width) -->
      <div class="flex">
        <div class="w-full max-w-xl">
          <BaseInput
            v-model="search"
            placeholder="Cari publikasi berdasarkan nama file..."
            :icon="true"
          />
        </div>
      </div>

      <!-- Content -->
      <div v-if="isLoading" class="min-h-[400px] flex items-center justify-center">
        <LoadingState message="Memuat daftar publikasi..." />
      </div>

      <template v-else>
        <div v-if="publications.length > 0" class="space-y-10">
          <!-- Grid 4 cards per row -->
          <div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 xl:gap-6">
            <PublicationCard
              v-for="pub in publications"
              :key="pub.id"
              :publication="pub"
              @click="handleCardClick"
              @drive="handleDrive"
              @print="handlePrint"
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
            title="Publikasi Tidak Ditemukan"
            message="Maaf, publikasi yang Anda cari tidak tersedia atau belum diterbitkan."
            @reset="search = ''"
          />
        </div>
      </template>
    </div>
  </PageContainer>
</template>
