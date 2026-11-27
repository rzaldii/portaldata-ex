<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import PublicationCard from '@/components/publication/PublicationCard.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getPublications, type ApiPublication } from '@/api/publication.api';
import BaseInput from '@/components/base/BaseInput.vue';
import BasePagination from '@/components/base/BasePagination.vue';
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue';

const route = useRoute();
const router = useRouter();

const publications = ref<ApiPublication[]>([]);
const allPublications = ref<ApiPublication[] | null>(null);
const totalItems = ref(0);
const isLoading = ref(true);

const search = ref((route.query.search as string) || '');
const page = ref(parseInt(route.query.page as string) || 1);
const perPage = ref(parseInt(route.query.perPage as string) || 8);

function syncUrl() {
  const query: Record<string, string> = {};
  if (search.value.trim()) query.search = search.value.trim();
  if (page.value > 1) query.page = String(page.value);
  if (perPage.value !== 8) query.perPage = String(perPage.value);

  router.replace({ query });
}

async function ensureAllPublications(): Promise<ApiPublication[]> {
  if (allPublications.value !== null) {
    return allPublications.value;
  }

  const firstPage = await getPublications({ page: 1, perPage: 100 });
  const items = [...firstPage.data];

  if (firstPage.meta.totalPages > 1) {
    const remainingRequests = [];
    for (let p = 2; p <= firstPage.meta.totalPages; p++) {
      remainingRequests.push(getPublications({ page: p, perPage: 100 }));
    }
    const remainingPages = await Promise.all(remainingRequests);
    for (const res of remainingPages) {
      items.push(...res.data);
    }
  }

  allPublications.value = items;
  return items;
}

async function fetchPublications() {
  try {
    const keyword = search.value.trim().toLowerCase();

    if (keyword) {
      // Backend getPublications currently ignores `search` (where: {}),
      // so fetch all publications once and filter/paginate client-side.
      if (allPublications.value === null) {
        isLoading.value = true;
      }
      const all = await ensureAllPublications();
      const filtered = all.filter((pub) =>
        pub.file_name.toLowerCase().includes(keyword)
      );
      totalItems.value = filtered.length;
      const start = (page.value - 1) * perPage.value;
      publications.value = filtered.slice(start, start + perPage.value);
    } else {
      isLoading.value = true;
      const response = await getPublications({
        page: page.value,
        perPage: perPage.value,
      });
      publications.value = response.data;
      totalItems.value = response.meta.total;
    }
  } catch (error) {
    console.error('Failed to fetch publications:', error);
    publications.value = [];
    totalItems.value = 0;
  } finally {
    isLoading.value = false;
  }
}

watch([page, perPage], () => {
  syncUrl();
  fetchPublications();
});

watch(search, () => {
  syncUrl();
  if (page.value !== 1) {
    page.value = 1;
  } else {
    fetchPublications();
  }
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
