<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { RouterLink } from 'vue-router';
import AdminLayout from '@/components/admin/AdminLayout.vue';
import AdminInfographicForm from '@/components/admin/AdminInfographicForm.vue';
import { useAdminInfographics, type AdminInfographic } from '@/stores/adminInfographics';
import { formatDate } from '@/api/infographic.api';

const {
  getAll,
  create,
  update,
  remove,
  publishToPublic,
  fetchAll,
  categories,
} = useAdminInfographics();

const search = ref('');
const selectedCategory = ref('');
const currentPage = ref(1);
const perPage = ref('10');
const perPageOptions = ['10', '25', '50', '100'];

const isFormOpen = ref(false);
const editingInfographic = ref<AdminInfographic | null>(null);
const isPublishing = ref(false);

const filteredInfographics = ref<AdminInfographic[]>([]);
const paginatedInfographics = ref<AdminInfographic[]>([]);

const perPageNum = computed(() => parseInt(perPage.value, 10));
const pageStart = computed(() => (currentPage.value - 1) * perPageNum.value + 1);
const pageEnd = computed(() => Math.min(currentPage.value * perPageNum.value, filteredInfographics.value.length));

function applyFilters() {
  let result = getAll();

  if (search.value) {
    const s = search.value.toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(s) ||
        item.description?.toLowerCase().includes(s) ||
        item.category.toLowerCase().includes(s) ||
        item.tags.some((tag) => tag.toLowerCase().includes(s))
    );
  }

  if (selectedCategory.value) {
    result = result.filter((item) => item.category === selectedCategory.value);
  }

  filteredInfographics.value = result;
  currentPage.value = 1;
  updatePagination();
}

function updatePagination() {
  const start = (currentPage.value - 1) * perPageNum.value;
  paginatedInfographics.value = filteredInfographics.value.slice(start, start + perPageNum.value);
}

function totalPages() {
  return Math.max(1, Math.ceil(filteredInfographics.value.length / perPageNum.value));
}

watch(
  () => [search.value, selectedCategory.value],
  () => {
    applyFilters();
  }
);

watch(
  () => [currentPage.value, perPage.value],
  () => {
    updatePagination();
  }
);

onMounted(async () => {
  await fetchAll();
  applyFilters();
});

function handleAdd() {
  editingInfographic.value = null;
  isFormOpen.value = true;
}

function handleEdit(item: AdminInfographic) {
  editingInfographic.value = item;
  isFormOpen.value = true;
}

async function handleDelete(item: AdminInfographic) {
  if (!confirm(`Hapus "${item.title}"? Tindakan ini tidak dapat dibatalkan.`)) return;
  await remove(item.id);
  applyFilters();
}

async function handleFormSave(data: Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>) {
  await create(data);
  isFormOpen.value = false;
  editingInfographic.value = null;
  applyFilters();
}

async function handleFormUpdate(id: number, data: Partial<AdminInfographic>) {
  await update(id, data);
  isFormOpen.value = false;
  editingInfographic.value = null;
  applyFilters();
}

function handleFormClose() {
  isFormOpen.value = false;
  editingInfographic.value = null;
}

async function handlePublish() {
  isPublishing.value = true;
  await new Promise((resolve) => setTimeout(resolve, 500));
  // Publish all unpublished infographics
  const allItems = getAll();
  for (const item of allItems) {
    if (!item.isPublished) {
      await publishToPublic(item.id);
    }
  }
  isPublishing.value = false;
  alert('Data infografis telah dipublikasikan ke halaman publik.');
}
</script>

<template>
  <AdminLayout>
    <!-- Breadcrumb -->
    <nav class="flex items-center gap-1 text-xs font-semibold tracking-[0.3px] leading-4">
      <RouterLink to="/admin" class="text-[#75777d] hover:text-[#0d1c2d] transition-colors">Beranda Admin</RouterLink>
      <span class="text-[#75777d]">&gt;</span>
      <span class="text-[#0d1c2d]">Infografis</span>
    </nav>

    <!-- Heading -->
    <h1 class="mt-1 font-display text-2xl leading-8 tracking-[-0.6px] text-[#091426]">Kelola Infografis</h1>

    <!-- Actions -->
    <div class="mt-8 flex flex-wrap items-center justify-end gap-3">
      <button
        type="button"
        @click="handleAdd"
        class="flex items-center gap-2 bg-[#4e9090] hover:bg-[#3d7373] text-white text-sm font-medium leading-5 rounded px-4 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
      >
        <svg class="w-[10.5px] h-[10.5px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Tambah Infografis
      </button>
      <button
        type="button"
        @click="handlePublish"
        :disabled="isPublishing"
        class="flex items-center gap-2 bg-[#4e9090] hover:bg-[#3d7373] disabled:opacity-60 text-white text-sm font-medium leading-5 rounded px-4 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
        </svg>
        Publikasikan Halaman produk
      </button>
    </div>

    <!-- Search & Filters -->
    <div class="mt-6 grid grid-cols-12 gap-4">
      <div class="col-span-12 md:col-span-9 relative">
        <svg class="absolute left-[14px] top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          v-model="search"
          type="text"
          placeholder="Cari infografis..."
          class="w-full bg-white border border-[rgba(226,232,240,0.9)] rounded-xl pl-[41px] pr-[17px] py-3 text-sm text-[#303841] placeholder:text-[#94a3b8] outline-none focus:border-[#4e9090] transition-colors"
        />
      </div>
      <div class="col-span-12 md:col-span-3 relative">
        <select
          v-model="selectedCategory"
          class="w-full appearance-none bg-white border border-[rgba(226,232,240,0.9)] rounded-xl pl-[17px] pr-[41px] py-[11px] text-sm font-medium leading-5 text-[#303841] outline-none cursor-pointer focus:border-[#4e9090] transition-colors"
        >
          <option value="">Semua Kategori</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
        <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </div>

    <!-- Table Card -->
    <div class="mt-6 bg-white border border-[rgba(226,232,240,0.9)] rounded-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full min-w-[860px]">
          <thead>
            <tr class="bg-[rgba(245,245,245,0.6)] border-b border-[#f1f5f9]">
              <th class="px-6 py-4 text-left text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Judul</th>
              <th class="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Kategori</th>
              <th class="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Gambar</th>
              <th class="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Dibuat</th>
              <th class="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Status</th>
              <th class="px-6 py-4 text-right text-[11px] font-bold uppercase tracking-[0.55px] leading-[16.5px] text-[rgba(48,56,65,0.7)]">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in paginatedInfographics" :key="item.id" class="border-t border-[#f1f5f9] hover:bg-[#fafafa] transition-colors" :class="{ 'bg-[#fef3f2]': !item.isPublished }">
              <td class="max-w-[425px] px-6 py-4">
                <p class="text-sm font-bold leading-[19.25px] text-[#303841] truncate">{{ item.title }}</p>
                <p class="mt-1 text-xs leading-4 text-[#94a3b8] truncate">{{ item.description || '' }}</p>
              </td>
              <td class="px-5 py-4">
                <span class="inline-flex items-center bg-[rgba(118,171,174,0.15)] border border-[rgba(118,171,174,0.3)] rounded-md px-[11px] py-[5px] text-xs font-semibold leading-4 text-[#303841] whitespace-nowrap">
                  {{ item.category }}
                </span>
              </td>
              <td class="px-5 py-4">
                <span class="inline-flex items-center gap-1.5 bg-[#f8fafc] border border-[rgba(226,232,240,0.6)] rounded px-[9px] py-[3px]">
                  <svg class="w-3.5 h-3.5 text-[#76abae]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25z" />
                  </svg>
                  <span class="text-xs font-medium leading-4 text-[#76abae] whitespace-nowrap">{{ item.imageUrls.length }} URL</span>
                </span>
              </td>
              <td class="px-5 py-4 text-xs font-medium leading-4 text-[#64748b] whitespace-nowrap">{{ formatDate(item.createdAt) }}</td>
              <td class="px-5 py-4">
                <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium leading-4"
                  :class="item.isPublished ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#fef3f2] text-[#991b1b]'">
                  {{ item.isPublished ? 'Dipublikasikan' : 'Draft' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center justify-end gap-1">
                  <button
                    type="button"
                    @click="handleEdit(item)"
                    title="Edit"
                    class="p-1.5 rounded-lg text-[#64748b] hover:text-[#4e9090] hover:bg-[#f2f1ef] transition-colors cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    @click="handleDelete(item)"
                    title="Hapus"
                    class="p-1.5 rounded-lg text-[#64748b] hover:text-[#d00000] hover:bg-[#fee2e2] transition-colors cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="paginatedInfographics.length === 0">
              <td colspan="6" class="px-6 py-12 text-center text-sm text-[#94a3b8]">Tidak ada infografis ditemukan</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="filteredInfographics.length > 0" class="border-t border-[#f1f5f9] px-6 pt-[17px] pb-4 flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs leading-4 font-medium text-[rgba(48,56,65,0.75)]">
          Menampilkan <span class="font-bold text-[#303841]">{{ pageStart }} - {{ pageEnd }}</span> dari <span class="font-bold text-[#303841]">{{ filteredInfographics.length }}</span>
        </p>
        <div class="flex items-center gap-4">
          <div class="relative">
            <select
              v-model="perPage"
              class="appearance-none bg-[#f8fafc] border border-[rgba(226,232,240,0.8)] rounded-lg pl-[13px] pr-[33px] py-[7px] text-xs font-semibold leading-4 text-[#303841] outline-none cursor-pointer"
            >
              <option v-for="n in perPageOptions" :key="n" :value="n">{{ n }}</option>
            </select>
            <svg class="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#303841] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              @click="currentPage = Math.max(1, currentPage - 1)"
              :disabled="currentPage <= 1"
              class="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-[7px] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            >
              <svg class="w-4 h-4 text-[#303841]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span class="px-2 text-xs font-semibold leading-4 text-[#303841] whitespace-nowrap">{{ currentPage }} / {{ totalPages() }}</span>
            <button
              type="button"
              @click="currentPage = Math.min(totalPages(), currentPage + 1)"
              :disabled="currentPage >= totalPages()"
              class="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-[7px] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            >
              <svg class="w-4 h-4 text-[#303841]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Form Modal -->
    <AdminInfographicForm
      :model-value="editingInfographic"
      :categories="categories"
      :is-open="isFormOpen"
      @save="handleFormSave"
      @update="handleFormUpdate"
      @close="handleFormClose"
    />
  </AdminLayout>
</template>
