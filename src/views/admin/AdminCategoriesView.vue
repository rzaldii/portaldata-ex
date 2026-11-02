<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import AdminLayout from '@/components/admin/AdminLayout.vue';
import AdminCategoryForm from '@/components/admin/AdminCategoryForm.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import { useAdminCategories } from '@/stores/adminCategories';
import type { Category } from '@/types';

const {
  getAll,
  create,
  update,
  remove,
  publishToPublic,
} = useAdminCategories();

const search = ref('');
const currentPage = ref(1);
const perPage = ref('10');
const perPageOptions = ['10', '25', '50', '100'];

const isFormOpen = ref(false);
const editingCategory = ref<Category | null>(null);
const isPublishing = ref(false);

const filteredCategories = ref<Category[]>([]);
const paginatedCategories = ref<Category[]>([]);

function applyFilters() {
  let result = getAll();

  if (search.value) {
    const s = search.value.toLowerCase();
    result = result.filter(
      (item) =>
        item.name.toLowerCase().includes(s) ||
        item.slug.toLowerCase().includes(s) ||
        item.icon.toLowerCase().includes(s)
    );
  }

  filteredCategories.value = result;
  currentPage.value = 1;
  updatePagination();
}

function updatePagination() {
  const perPageNum = parseInt(perPage.value, 10);
  const start = (currentPage.value - 1) * perPageNum;
  paginatedCategories.value = filteredCategories.value.slice(start, start + perPageNum);
}

function totalPages() {
  const perPageNum = parseInt(perPage.value, 10);
  return Math.ceil(filteredCategories.value.length / perPageNum);
}

watch(
  () => search.value,
  () => {
    applyFilters()
  }
)

watch(
  () => [currentPage.value, perPage.value],
  () => {
    updatePagination()
  }
)

onMounted(() => {
  applyFilters();
});

function handleAdd() {
  editingCategory.value = null;
  isFormOpen.value = true;
}

function handleEdit(item: Category) {
  editingCategory.value = item;
  isFormOpen.value = true;
}

async function handleDelete(item: Category) {
  if (!confirm(`Hapus "${item.name}"? Tindakan ini tidak dapat dibatalkan.`)) return;
  remove(item.id);
  applyFilters();
}

function handleFormSave(data: Omit<Category, 'id'>) {
  create(data);
  isFormOpen.value = false;
  editingCategory.value = null;
  applyFilters();
}

function handleFormUpdate(id: string, data: Partial<Category>) {
  update(id, data);
  isFormOpen.value = false;
  editingCategory.value = null;
  applyFilters();
}

function handleFormClose() {
  isFormOpen.value = false;
  editingCategory.value = null;
}

async function handlePublish() {
  isPublishing.value = true;
  await new Promise((resolve) => setTimeout(resolve, 500));
  publishToPublic();
  isPublishing.value = false;
  alert('Data kategori telah dipublikasikan.');
}
</script>

<template>
  <AdminLayout>
    <template #header-title>Kelola Kategori</template>
    <template #header-actions>
      <BaseButton @click="handleAdd" icon="plus" size="sm">Tambah Kategori</BaseButton>
      <BaseButton @click="handlePublish" :loading="isPublishing" variant="secondary" size="sm">Publikasikan</BaseButton>
    </template>

    <!-- Search Bar -->
    <div class="mb-6">
      <BaseInput
        v-model="search"
        placeholder="Cari kategori..."
        :icon="true"
        @input="applyFilters"
        class="max-w-xl"
      />
    </div>

    <!-- Table -->
    <div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Nama</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden md:table-cell">Slug</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">Ikon</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">Dataset</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
            <tr v-for="item in paginatedCategories" :key="item.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <td class="px-4 py-4">
                <div class="font-medium text-slate-900 dark:text-white">{{ item.name }}</div>
              </td>
              <td class="px-4 py-4 hidden md:table-cell text-sm text-slate-500 dark:text-slate-400 font-mono">{{ item.slug }}</td>
              <td class="px-4 py-4 hidden lg:table-cell">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">{{ item.icon }}</span>
              </td>
              <td class="px-4 py-4 hidden lg:table-cell text-sm text-slate-500 dark:text-slate-400">{{ item.datasetCount }}</td>
              <td class="px-4 py-4">
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    @click="handleEdit(item)"
                    class="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                    title="Edit"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    @click="handleDelete(item)"
                    class="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    title="Hapus"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="paginatedCategories.length === 0">
              <td :colspan="5" class="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                <svg class="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <p>Tidak ada kategori ditemukan</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="filteredCategories.length > 0" class="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
          Menampilkan {{ (currentPage - 1) * parseInt(perPage) + 1 }} - {{ Math.min(currentPage * parseInt(perPage), filteredCategories.length) }} dari {{ filteredCategories.length }}
        </div>
        <div class="flex items-center gap-2">
          <BaseSelect
            v-model="perPage"
            :options="perPageOptions.map(n => ({ value: n, label: n }))"
            class="w-auto"
          />
          <button
            type="button"
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage <= 1"
            class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <span class="px-3 text-sm text-slate-700 dark:text-slate-300">{{ currentPage }} / {{ totalPages() }}</span>
          <button
            type="button"
            @click="currentPage = Math.min(totalPages(), currentPage + 1)"
            :disabled="currentPage >= totalPages()"
            class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Form Modal -->
    <AdminCategoryForm
      :model-value="editingCategory"
      :is-open="isFormOpen"
      @save="handleFormSave"
      @update="handleFormUpdate"
      @close="handleFormClose"
    />
  </AdminLayout>
</template>