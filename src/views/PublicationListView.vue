<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { RouterLink, useRoute, useRouter } from 'vue-router';
import PageContainer from '@/components/layout/PageContainer.vue';
import PublicationCard from '@/components/publication/PublicationCard.vue';
import EmptyState from '@/components/common/EmptyState.vue';
import LoadingState from '@/components/common/LoadingState.vue';
import { getPublications, type ApiPublication } from '@/api/publication.api';
import iconBreadcrumbChevron from '@/assets/publication/icon-breadcrumb-chevron.svg';
import iconChevronLeft from '@/assets/publication/icon-chevron-left.svg';
import iconChevronRight from '@/assets/publication/icon-chevron-right.svg';
import iconSearch from '@/assets/publication/icon-search.svg';

const route = useRoute();
const router = useRouter();

const publications = ref<ApiPublication[]>([]);
const totalItems = ref(0);
const isLoading = ref(true);

const search = ref((route.query.search as string) || '');
const page = ref(parseInt(route.query.page as string) || 1);
const perPage = ref(parseInt(route.query.perPage as string) || 8);

const totalPages = computed(() => Math.max(1, Math.ceil(totalItems.value / perPage.value)));
const rangeStart = computed(() => (totalItems.value === 0 ? 0 : (page.value - 1) * perPage.value + 1));
const rangeEnd = computed(() => Math.min(page.value * perPage.value, totalItems.value));

const visiblePages = computed<(number | '...')[]>(() => {
  const pages: (number | '...')[] = [];
  const total = totalPages.value;
  const current = page.value;

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    pages.push(1);
    if (current > 3) pages.push('...');
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (current < total - 2) pages.push('...');
    pages.push(total);
  }

  return pages;
});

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

function goToPage(p: number) {
  if (p >= 1 && p <= totalPages.value) {
    page.value = p;
  }
}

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
</script>

<template>
  <div class="min-h-[calc(100dvh-52px)] bg-[#e8e7e4] dark:bg-[#0d1117]">
    <PageContainer>
      <!-- Breadcrumb + page header -->
      <div class="pb-6 pt-6">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2">
          <RouterLink
            to="/"
            class="text-sm leading-5 text-[#6b6b65] transition-colors hover:text-[#2d3340] dark:text-slate-400 dark:hover:text-slate-200"
          >
            Beranda
          </RouterLink>
          <img :src="iconBreadcrumbChevron" alt="" class="dark:brightness-0 dark:invert" />
          <span class="text-sm font-medium leading-5 text-[#2d3340] dark:text-slate-100">Publikasi</span>
        </nav>
        <div class="mt-6 flex flex-col gap-2">
          <h1 class="font-display text-[40px] leading-[48px] tracking-[-0.8px] text-[#2d3340] dark:text-slate-100">
            Publikasi
          </h1>
          <p class="text-[15px] leading-6 text-[#6b6b65] dark:text-slate-400">
            Temukan dan unduh dokumen publikasi resmi Kabupaten Malang
          </p>
        </div>

        <!-- Search -->
        <div
          class="mt-6 flex h-[50px] w-full max-w-[672px] items-center rounded-[6px] border border-[#cbd5e1] bg-white p-px shadow-[0px_1px_1px_rgba(0,0,0,0.05)] dark:border-[#30363d] dark:bg-[#161b22]"
        >
          <div
            class="flex h-full w-12 shrink-0 items-center justify-center rounded-bl-[6px] rounded-tl-[6px] border border-[#7c848f] bg-[#f1f5f9] dark:border-[#30363d] dark:bg-[#21262d]"
          >
            <img :src="iconSearch" alt="" />
          </div>
          <input
            v-model="search"
            type="text"
            placeholder="cari dokumen publikasi kabupaten malang"
            class="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-[#2d3340] outline-none placeholder:text-[#6b7280] dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      <!-- Content -->
      <div v-if="isLoading" class="min-h-[400px]">
        <LoadingState type="cards" />
      </div>

      <template v-else>
        <div v-if="publications.length > 0">
          <!-- Grid 4 cards per row -->
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
          <div
            class="mt-8 flex flex-col gap-4 rounded-[8px] bg-white p-4 shadow-[0px_1px_1px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between dark:bg-[#161b22]"
          >
            <p class="text-xs leading-4 text-[#505f76] dark:text-slate-400">
              Menampilkan
              <span class="font-bold">{{ rangeStart }} - {{ rangeEnd }}</span>
              dari {{ totalItems }} dokumen publikasi
            </p>

            <div class="flex items-center gap-1">
              <button
                type="button"
                :disabled="page === 1"
                class="flex items-center gap-1 rounded-[2px] bg-[#f8f9ff] px-2 py-[6px] text-xs font-semibold tracking-[0.3px] text-[#505f76] transition-colors hover:bg-[#eef0ff] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#21262d] dark:text-slate-300 dark:hover:bg-[#2a3040]"
                @click="goToPage(page - 1)"
              >
                <img :src="iconChevronLeft" alt="" class="dark:brightness-0 dark:invert" />
                Sebelumnya
              </button>

              <template v-for="p in visiblePages" :key="p">
                <button
                  v-if="p !== '...'"
                  type="button"
                  class="flex h-8 w-8 items-center justify-center rounded-[2px] text-xs transition-colors"
                  :class="p === page
                    ? 'bg-[#e84e20] font-medium text-white'
                    : 'bg-[#f8f9ff] font-semibold tracking-[0.3px] text-[#505f76] hover:bg-[#eef0ff] dark:bg-[#21262d] dark:text-slate-300 dark:hover:bg-[#2a3040]'"
                  @click="goToPage(p as number)"
                >
                  {{ p }}
                </button>
                <span v-else class="flex h-8 w-8 items-center justify-center text-xs text-[#505f76] dark:text-slate-400">...</span>
              </template>

              <button
                type="button"
                :disabled="page === totalPages"
                class="flex items-center gap-1 rounded-[2px] bg-[#f8f9ff] px-2 py-[6px] text-xs font-semibold tracking-[0.3px] text-[#505f76] transition-colors hover:bg-[#eef0ff] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#21262d] dark:text-slate-300 dark:hover:bg-[#2a3040]"
                @click="goToPage(page + 1)"
              >
                Selanjutnya
                <img :src="iconChevronRight" alt="" class="dark:brightness-0 dark:invert" />
              </button>
            </div>
          </div>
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
