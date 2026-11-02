<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import AdminLayout from '@/components/admin/AdminLayout.vue';
import AdminInfographicForm from '@/components/admin/AdminInfographicForm.vue';
import BaseButton from '@/components/base/BaseButton.vue';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import { useAdminInfographics, type AdminInfographic } from '@/stores/adminInfographics';
import { formatDate } from '@/api/infographic.api';

const {
  getAll,
  create,
  update,
  remove,
  publishToPublic,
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

function applyFilters() {
  let result = getAll();

  if (search.value) {
    const s = search.value.toLowerCase();
    result = result.filter(
      (item) =>
        item.title.toLowerCase().includes(s) ||
        item.description.toLowerCase().includes(s) ||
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
  const perPageNum = parseInt(perPage.value, 10);
  const start = (currentPage.value - 1) * perPageNum;
  paginatedInfographics.value = filteredInfographics.value.slice(start, start + perPageNum);
}

function totalPages() {
  const perPageNum = parseInt(perPage.value, 10);
  return Math.ceil(filteredInfographics.value.length / perPageNum);
}

watch(
  () => [search.value, selectedCategory.value],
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
  editingInfographic.value = null;
  isFormOpen.value = true;
}

function handleEdit(item: AdminInfographic) {
  editingInfographic.value = item;
  isFormOpen.value = true;
}

async function handleDelete(item: AdminInfographic) {
  if (!confirm(`Hapus "${item.title}"? Tindakan ini tidak dapat dibatalkan.`)) return;
  remove(item.id);
  applyFilters();
}

function handleFormSave(data: Omit<AdminInfographic, 'id' | 'created_at' | 'updated_at' | 'view_count'>) {
  create(data);
  isFormOpen.value = false;
  editingInfographic.value = null;
  applyFilters();
}

function handleFormUpdate(id: number, data: Partial<AdminInfographic>) {
  update(id, data);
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
  publishToPublic();
  isPublishing.value = false;
  alert('Data infografis telah dipublikasikan ke halaman publik.');
}
</script>

<template>
  <AdminLayout>
    <template #header-title>Kelola Infografis</template>
    <template #header-actions>
      <BaseButton @click="handleAdd" icon="plus" size="sm">Tambah Infografis</BaseButton>
      <BaseButton @click="handlePublish" :loading="isPublishing" variant="secondary" size="sm">Publikasikan ke Halaman Publik</BaseButton>
    </template>

    <!-- Search & Filter Bar -->
    <div class="mb-6 flex flex-col sm:flex-row gap-4">
      <div class="flex-1 max-w-xl sm:max-w-none">
        <BaseInput
          v-model="search"
          placeholder="Cari infografis..."
          :icon="true"
          @input="applyFilters"
        />
      </div>
      <div class="w-full sm:w-48">
        <BaseSelect
          v-model="selectedCategory"
          :options="[{ value: '', label: 'Semua Kategori' }, ...categories.map(c => ({ value: c, label: c }))]"
          placeholder="Kategori"
          @change="applyFilters"
        />
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Judul</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden md:table-cell">Kategori</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">Gambar</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden lg:table-cell">Dibuat</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
            <tr v-for="item in paginatedInfographics" :key="item.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
              <td class="px-4 py-4">
                <div class="font-medium text-slate-900 dark:text-white">{{ item.title }}</div>
                <div class="text-sm text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">{{ item.description }}</div>
              </td>
              <td class="px-4 py-4 hidden md:table-cell">
                <span class="px-2 py-1 text-xs font-medium rounded-full" :style="{ backgroundColor: 'var(--primary)', color: 'white' }">{{ item.category }}</span>
              </td>
              <td class="px-4 py-4 hidden lg:table-cell text-sm text-slate-500 dark:text-slate-400">
                {{ item.image_urls.length }} URL
              </td>
              <td class="px-4 py-4 hidden lg:table-cell text-sm text-slate-500 dark:text-slate-400">{{ formatDate(item.created_at) }}</td>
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
            <tr v-if="paginatedInfographics.length === 0">
              <td :colspan="5" class="px-4 py-12 text-center text-slate-500 dark:text-slate-400">
                <svg class="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-1.5 0h1.5m-18 0v-1.5m0 0A2.25 2.25 0 016 0h2.25m0 0h10.5A2.25 2.25 0 0121 2.25V3m-1.5 0v11.25A2.25 2.25 0 0018 16.5h-2.25m0 0H6m9.75-13.5v16.5" />
                </svg>
                <p>Tidak ada infografis ditemukan</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="filteredInfographics.length > 0" class="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div class="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
          Menampilkan {{ (currentPage - 1) * parseInt(perPage) + 1 }} - {{ Math.min(currentPage * parseInt(perPage), filteredInfographics.length) }} dari {{ filteredInfographics.length }}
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