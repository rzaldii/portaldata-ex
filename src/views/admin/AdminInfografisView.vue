<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { RouterLink } from 'vue-router';
import AdminLayout from '@/components/admin/AdminLayout.vue';
import AdminInfographicForm from '@/components/admin/AdminInfographicForm.vue';
import { useAdminInfographics, type AdminInfographic } from '@/stores/adminInfographics';
import { deleteUploadedInfographicImages, formatDate, uploadInfographicImage } from '@/api/infographic.api';

const {
  getAll,
  create,
  update,
  remove,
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
const isSavingForm = ref(false);
const formError = ref('');
const pendingStatusChanges = ref<Record<number, boolean>>({});
const isSavingStatuses = ref(false);
const saveProgress = ref(0);
const saveError = ref('');
const statusToast = ref<{ type: 'success' | 'error'; message: string } | null>(null);
let statusToastTimer: ReturnType<typeof setTimeout> | undefined;

const filteredInfographics = ref<AdminInfographic[]>([]);
const paginatedInfographics = ref<AdminInfographic[]>([]);

const perPageNum = computed(() => parseInt(perPage.value, 10));
const pageStart = computed(() => (currentPage.value - 1) * perPageNum.value + 1);
const pageEnd = computed(() => Math.min(currentPage.value * perPageNum.value, filteredInfographics.value.length));
const pendingStatusCount = computed(() => Object.keys(pendingStatusChanges.value).length);
const pendingPublishCount = computed(() => Object.values(pendingStatusChanges.value).filter(Boolean).length);
const pendingDraftCount = computed(() => pendingStatusCount.value - pendingPublishCount.value);

function getSelectedStatus(item: AdminInfographic): boolean {
  return pendingStatusChanges.value[item.id] ?? item.isPublished;
}

function hasPendingStatus(item: AdminInfographic): boolean {
  return Object.prototype.hasOwnProperty.call(pendingStatusChanges.value, item.id);
}

type InfographicFormPayload = {
  data: Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>;
  imageOrder: ({ type: 'url'; url: string } | { type: 'file'; file: File })[];
};

function getFormErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) return response.data.message;
  }
  return error instanceof Error ? error.message : 'Gagal menyimpan infografis. Coba lagi.';
}

async function resolveFormImages(
  images: InfographicFormPayload['imageOrder'],
  uploadedUrls: string[],
): Promise<string[]> {
  const imageUrls: string[] = [];
  for (const image of images) {
    if (image.type === 'url') {
      imageUrls.push(image.url);
      continue;
    }
    const uploadedUrl = await uploadInfographicImage(image.file);
    uploadedUrls.push(uploadedUrl);
    imageUrls.push(uploadedUrl);
  }
  return imageUrls;
}

async function cleanupUploadedImages(urls: string[]) {
  try {
    await deleteUploadedInfographicImages(urls);
  } catch (error) {
    console.error('Failed to clean up uploaded infographic images:', error);
  }
}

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
  formError.value = '';
  isFormOpen.value = true;
}

function handleEdit(item: AdminInfographic) {
  editingInfographic.value = item;
  formError.value = '';
  isFormOpen.value = true;
}

async function handleDelete(item: AdminInfographic) {
  if (!confirm(`Hapus "${item.title}"? Tindakan ini tidak dapat dibatalkan.`)) return;
  await remove(item.id);
  applyFilters();
}

async function handleFormSave(payload: InfographicFormPayload) {
  isSavingForm.value = true;
  formError.value = '';
  let uploadedUrls: string[] = [];
  try {
    const imageUrls = await resolveFormImages(payload.imageOrder, uploadedUrls);
    await create({ ...payload.data, imageUrls });
    isFormOpen.value = false;
    editingInfographic.value = null;
    applyFilters();
  } catch (error) {
    await cleanupUploadedImages(uploadedUrls);
    formError.value = getFormErrorMessage(error);
  } finally {
    isSavingForm.value = false;
  }
}

async function handleFormUpdate(id: number, payload: InfographicFormPayload) {
  isSavingForm.value = true;
  formError.value = '';
  let uploadedUrls: string[] = [];
  try {
    const imageUrls = await resolveFormImages(payload.imageOrder, uploadedUrls);
    await update(id, { ...payload.data, imageUrls });
    isFormOpen.value = false;
    editingInfographic.value = null;
    applyFilters();
  } catch (error) {
    await cleanupUploadedImages(uploadedUrls);
    formError.value = getFormErrorMessage(error);
  } finally {
    isSavingForm.value = false;
  }
}

function handleFormClose() {
  if (isSavingForm.value) return;
  isFormOpen.value = false;
  editingInfographic.value = null;
  formError.value = '';
}

function showStatusToast(type: 'success' | 'error', message: string) {
  statusToast.value = { type, message };
  if (statusToastTimer) clearTimeout(statusToastTimer);
  statusToastTimer = setTimeout(() => {
    statusToast.value = null;
  }, 3500);
}

function handleStatusChange(item: AdminInfographic, event: Event) {
  const checkbox = event.target as HTMLInputElement;
  const nextStatus = checkbox.checked;
  const changes = { ...pendingStatusChanges.value };
  if (nextStatus === item.isPublished) {
    delete changes[item.id];
  } else {
    changes[item.id] = nextStatus;
  }
  pendingStatusChanges.value = changes;
  saveError.value = '';
  statusToast.value = null;
  if (statusToastTimer) clearTimeout(statusToastTimer);
}

async function confirmStatusChanges() {
  if (isSavingStatuses.value || pendingStatusCount.value === 0) return;

  const changes = Object.entries(pendingStatusChanges.value).map(([id, isPublished]) => ({
    id: Number(id),
    isPublished,
  }));
  const savedIds: number[] = [];
  isSavingStatuses.value = true;
  saveProgress.value = 0;
  saveError.value = '';

  for (const change of changes) {
    try {
      await update(change.id, { isPublished: change.isPublished });
      savedIds.push(change.id);
    } catch {
      // Keep failed changes selected so the user can retry them.
    }
    saveProgress.value += 1;
  }

  const remainingChanges = { ...pendingStatusChanges.value };
  savedIds.forEach(id => delete remainingChanges[id]);
  pendingStatusChanges.value = remainingChanges;
  applyFilters();
  isSavingStatuses.value = false;

  const failedCount = changes.length - savedIds.length;
  if (failedCount > 0) {
    saveError.value = `${failedCount} perubahan gagal disimpan. Periksa koneksi lalu coba simpan kembali.`;
  } else {
    showStatusToast('success', `${savedIds.length} perubahan status berhasil disimpan.`);
  }
  saveProgress.value = 0;
}

function cancelStatusChange() {
  if (isSavingStatuses.value) return;
  pendingStatusChanges.value = {};
  saveError.value = '';
}

function dismissStatusToast() {
  statusToast.value = null;
  if (statusToastTimer) clearTimeout(statusToastTimer);
}

onUnmounted(() => {
  if (statusToastTimer) clearTimeout(statusToastTimer);
});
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
            <tr v-for="item in paginatedInfographics" :key="item.id" class="border-t border-[#f1f5f9] hover:bg-[#fafafa] transition-colors" :class="{ 'bg-[#fffbeb]': hasPendingStatus(item), 'bg-[#fef3f2]': !item.isPublished && !hasPendingStatus(item) }">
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
                <label :for="`published-${item.id}`" class="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1 text-xs font-medium text-[#303841]" :class="{ 'cursor-wait opacity-60': isSavingStatuses }">
                  <input
                    :id="`published-${item.id}`"
                    type="checkbox"
                    :checked="getSelectedStatus(item)"
                    :disabled="isSavingStatuses"
                    class="size-4 cursor-pointer accent-[#287c67] disabled:cursor-wait"
                    @change="handleStatusChange(item, $event)"
                  />
                  <span>{{ getSelectedStatus(item) ? 'Dipublikasikan' : 'Draft' }}</span>
                  <span v-if="hasPendingStatus(item)" class="rounded-full bg-[#fff1c2] px-2 py-0.5 text-[10px] font-semibold text-[#815b00]">Belum disimpan</span>
                </label>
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
    <Transition name="status-toast">
      <div
        v-if="pendingStatusCount > 0"
        class="fixed bottom-5 left-1/2 z-[3000] flex w-[calc(100vw-2rem)] max-w-[680px] -translate-x-1/2 flex-col gap-3 rounded-xl border border-[#d5e1df] bg-white p-4 shadow-[0_12px_36px_rgba(15,23,42,0.2)] sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-5"
        role="region"
        aria-label="Konfirmasi perubahan status"
        aria-live="polite"
      >
        <div class="flex min-w-0 items-start gap-3 text-[#263d40]">
          <span class="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e7f2ef] text-[#287c67]" aria-hidden="true">
            <svg class="size-4" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14m7-7H5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
          </span>
          <div class="min-w-0 flex-1 text-sm leading-5">
            <p class="font-semibold">{{ pendingStatusCount }} perubahan status belum disimpan</p>
            <p class="mt-0.5 text-xs text-[#617477]">
              {{ pendingPublishCount }} akan dipublikasikan · {{ pendingDraftCount }} akan menjadi draft.
            </p>
            <p v-if="saveError" role="alert" class="mt-1 text-xs font-medium text-[#a22a24]">{{ saveError }}</p>
          </div>
        </div>
        <div class="flex shrink-0 justify-end gap-2">
          <button
            type="button"
            class="min-h-11 rounded-lg border border-[#d5e1df] px-4 text-sm font-semibold text-[#425b5c] transition-colors hover:bg-[#f5f8f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287c67] disabled:opacity-60"
            :disabled="isSavingStatuses"
            @click="cancelStatusChange"
          >Batal</button>
          <button
            type="button"
            class="min-h-11 rounded-lg bg-[#287c67] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#216653] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287c67] disabled:cursor-wait disabled:opacity-60"
            :disabled="isSavingStatuses"
            @click="confirmStatusChanges"
          >{{ isSavingStatuses ? `Menyimpan ${saveProgress}/${pendingStatusCount}…` : `Konfirmasi & Simpan (${pendingStatusCount})` }}</button>
        </div>
      </div>
      <div
        v-else-if="statusToast"
        class="fixed bottom-6 left-1/2 z-[3000] flex w-[calc(100vw-2rem)] max-w-[480px] -translate-x-1/2 items-center gap-3 rounded-xl border px-4 py-3 shadow-[0_12px_36px_rgba(15,23,42,0.18)]"
        :class="statusToast.type === 'success' ? 'border-[#b7dfca] bg-[#f0faf4] text-[#155b3b]' : 'border-[#fecaca] bg-[#fff5f5] text-[#991b1b]'"
        :role="statusToast.type === 'error' ? 'alert' : 'status'"
        :aria-live="statusToast.type === 'error' ? 'assertive' : 'polite'"
      >
        <svg v-if="statusToast.type === 'success'" class="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <svg v-else class="size-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 8v4m0 4h.01M10.3 3.9 1.8 18.2A2 2 0 003.5 21h17a2 2 0 001.7-2.8L13.7 3.9a2 2 0 00-3.4 0Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <p class="min-w-0 flex-1 text-sm font-medium leading-5">{{ statusToast.message }}</p>
        <button
          type="button"
          class="inline-flex size-10 shrink-0 items-center justify-center rounded-lg opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          aria-label="Tutup notifikasi"
          @click="dismissStatusToast"
        >
          <svg class="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </Transition>

    <AdminInfographicForm
      :model-value="editingInfographic"
      :categories="categories"
      :is-open="isFormOpen"
      :is-saving="isSavingForm"
      :save-error="formError"
      @save="handleFormSave"
      @update="handleFormUpdate"
      @close="handleFormClose"
    />
  </AdminLayout>
</template>

<style scoped>
.status-toast-enter-active,
.status-toast-leave-active {
  transition: opacity 180ms ease, transform 180ms ease;
}

.status-toast-enter-from,
.status-toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@media (prefers-reduced-motion: reduce) {
  .status-toast-enter-active,
  .status-toast-leave-active {
    transition: none;
  }
}
</style>
