<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Category } from '@/types';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseButton from '@/components/base/BaseButton.vue';

interface Props {
  modelValue: Category | null;
  isOpen: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: Category | null): void;
  (e: 'save', data: Omit<Category, 'id'>): void;
  (e: 'update', id: string, data: Partial<Category>): void;
  (e: 'close'): void;
}>();

const form = ref<Omit<Category, 'id'>>({
  name: '',
  slug: '',
  datasetCount: 0,
  icon: 'category',
  image: '',
});

const datasetCountInput = ref('0');

const errors = ref<Record<string, string>>({});

const iconOptions = [
  { value: 'category', label: 'Default (category)' },
  { value: 'geographic', label: 'Geografis (map)' },
  { value: 'government', label: 'Pemerintahan (building)' },
  { value: 'social', label: 'Sosial (users)' },
  { value: 'finance', label: 'Keuangan (dollar-sign)' },
  { value: 'population', label: 'Penduduk (users)' },
  { value: 'communication', label: 'Komunikasi (globe)' },
  { value: 'agriculture', label: 'Pertanian (wheat)' },
  { value: 'industry', label: 'Industri (factory)' },
  { value: 'environment', label: 'Lingkungan (leaf)' },
  { value: 'district', label: 'Kecamatan (map-pin)' },
  { value: 'village', label: 'Kelurahan (home)' },
  { value: 'health', label: 'Kesehatan (heart-pulse)' },
  { value: 'education', label: 'Pendidikan (graduation-cap)' },
  { value: 'iku', label: 'IKU (target)' },
  { value: 'ikd', label: 'IKD (check-circle)' },
];

watch(() => props.isOpen, (open: boolean) => {
  if (open && props.modelValue) {
    form.value = {
      name: props.modelValue.name,
      slug: props.modelValue.slug,
      datasetCount: props.modelValue.datasetCount,
      icon: props.modelValue.icon,
      image: props.modelValue.image,
    };
    datasetCountInput.value = String(props.modelValue.datasetCount);
  } else if (open) {
    resetForm();
  }
});

function resetForm() {
  form.value = {
    name: '',
    slug: '',
    datasetCount: 0,
    icon: 'category',
    image: '',
  };
  datasetCountInput.value = '0';
  errors.value = {};
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.name.trim()) errors.value.name = 'Nama kategori wajib diisi';
  if (!form.value.slug.trim()) errors.value.slug = 'Slug wajib diisi';
  else if (!/^[a-z0-9-]+$/.test(form.value.slug)) {
    errors.value.slug = 'Slug hanya boleh berisi huruf kecil, angka, dan strip';
  }

  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (!validate()) return;

  form.value.datasetCount = parseInt(datasetCountInput.value, 10) || 0;

  if (props.modelValue) {
    emit('update', props.modelValue.id, form.value);
  } else {
    emit('save', form.value);
  }
  emit('close');
}

function generateSlugFromName() {
  if (!form.value.slug || form.value.slug === form.value.name.toLowerCase().replace(/\s+/g, '-')) {
    form.value.slug = form.value.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}

function handleClose() {
  emit('close');
  resetForm();
}
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="fixed inset-0 z-[2000] flex items-center justify-center p-4" @click.self="handleClose">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div class="relative w-full max-w-md max-h-[90vh] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
            {{ modelValue ? 'Edit Kategori' : 'Tambah Kategori' }}
          </h2>
          <button type="button" class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" @click="handleClose">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSave" class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          <!-- Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Nama Kategori *</label>
            <BaseInput
              id="name"
              v-model="form.name"
              placeholder="Contoh: Kesehatan"
              :error="errors.name"
              @input="generateSlugFromName"
            />
          </div>

          <!-- Slug -->
          <div>
            <label for="slug" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Slug (URL) *</label>
            <BaseInput
              id="slug"
              v-model="form.slug"
              placeholder="contoh: kesehatan"
              :error="errors.slug"
              help="Hanya huruf kecil, angka, dan strip. Digunakan untuk URL."
            />
          </div>

          <!-- Icon -->
          <div>
            <label for="icon" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Ikon</label>
            <BaseSelect
              id="icon"
              v-model="form.icon"
              :options="iconOptions"
              placeholder="Pilih ikon"
            />
          </div>

          <!-- Image URL -->
          <div>
            <label for="image" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">URL Gambar (opsional)</label>
            <BaseInput
              id="image"
              v-model="form.image"
              placeholder="/images/categories/nama.png"
              type="url"
            />
          </div>

          <!-- Dataset Count (read-only for now, managed by system) -->
          <div>
            <label for="datasetCount" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Jumlah Dataset</label>
            <BaseInput
              id="datasetCount"
              v-model="datasetCountInput"
              type="number"
              min="0"
              class="w-32"
            />
          </div>
        </form>

        <!-- Footer Actions -->
        <div class="flex items-center justify-end gap-3 p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <BaseButton type="button" variant="secondary" @click="handleClose">Batal</BaseButton>
          <BaseButton type="submit" form="admin-category-form" :loading="false">{{ modelValue ? 'Simpan Perubahan' : 'Tambah Kategori' }}</BaseButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: all 0.2s ease-out;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.modal-fade-enter-from .modal-container,
.modal-fade-leave-to .modal-container {
  transform: scale(0.95);
  opacity: 0;
}
</style>