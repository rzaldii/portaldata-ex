<script setup lang="ts">
import { ref, watch } from 'vue';
import type { AdminInfographic } from '@/stores/adminInfographics';
import BaseInput from '@/components/base/BaseInput.vue';
import BaseSelect from '@/components/base/BaseSelect.vue';
import BaseButton from '@/components/base/BaseButton.vue';

interface Props {
  modelValue: AdminInfographic | null;
  categories: string[];
  isOpen: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: AdminInfographic | null): void;
  (e: 'save', data: Omit<AdminInfographic, 'id' | 'created_at' | 'updated_at' | 'view_count'>): void;
  (e: 'update', id: number, data: Partial<AdminInfographic>): void;
  (e: 'close'): void;
}>();

const form = ref<Omit<AdminInfographic, 'id' | 'created_at' | 'updated_at' | 'view_count'>>({
  title: '',
  description: '',
  image_urls: [''],
  category: '',
  tags: [],
});

const imageUrlInputs = ref<string[]>(['']);
const tagsInput = ref('');
const errors = ref<Record<string, string>>({});

watch(() => props.isOpen, (open: boolean) => {
  if (open && props.modelValue) {
    form.value = {
      title: props.modelValue.title,
      description: props.modelValue.description,
      image_urls: [...props.modelValue.image_urls],
      category: props.modelValue.category,
      tags: [...props.modelValue.tags],
    };
    imageUrlInputs.value = props.modelValue.image_urls.length > 0 ? [...props.modelValue.image_urls] : [''];
    tagsInput.value = props.modelValue.tags.join(', ');
  } else if (open) {
    resetForm();
  }
});

function resetForm() {
  form.value = {
    title: '',
    description: '',
    image_urls: [''],
    category: '',
    tags: [],
  };
  imageUrlInputs.value = [''];
  tagsInput.value = '';
  errors.value = {};
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.title.trim()) errors.value.title = 'Judul wajib diisi';
  if (!form.value.description.trim()) errors.value.description = 'Deskripsi wajib diisi';
  if (!form.value.category) errors.value.category = 'Kategori wajib dipilih';
  if (form.value.image_urls.length === 0 || !form.value.image_urls[0]?.trim()) {
    errors.value.image_urls = 'Minimal satu URL gambar wajib diisi';
  }

  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (!validate()) return;

  form.value.image_urls = imageUrlInputs.value.filter((u: string) => u.trim());
  form.value.tags = tagsInput.value.split(',').map(t => t.trim()).filter(Boolean);

  if (props.modelValue) {
    emit('update', props.modelValue.id, form.value);
  } else {
    emit('save', form.value);
  }
  emit('close');
}

function addImageUrl() {
  imageUrlInputs.value.push('');
}

function removeImageUrl(index: number) {
  if (imageUrlInputs.value.length > 1) {
    imageUrlInputs.value.splice(index, 1);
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
      <div class="relative w-full max-w-2xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        <!-- Header -->
        <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
            {{ modelValue ? 'Edit Infografis' : 'Tambah Infografis' }}
          </h2>
          <button type="button" class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" @click="handleClose">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSave" class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          <!-- Title -->
          <div>
            <label for="title" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Judul *</label>
            <BaseInput
              id="title"
              v-model="form.title"
              placeholder="Contoh: Infografis Data Kesehatan Kabupaten Malang"
              :error="errors.title"
            />
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Deskripsi *</label>
            <textarea
              id="description"
              v-model="form.description"
              placeholder="Deskripsi singkat infografis..."
              rows="3"
              class="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors resize-none"
              :class="{ 'border-red-500 focus:ring-red-500': errors.description }"
            />
            <p v-if="errors.description" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.description }}</p>
          </div>

          <!-- Category -->
          <div>
            <label for="category" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Kategori *</label>
            <BaseSelect
              id="category"
              v-model="form.category"
              :options="categories.map(c => ({ value: c, label: c }))"
              placeholder="Pilih kategori"
              :error="errors.category"
            />
          </div>

          <!-- Tags -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Tag (pisahkan dengan koma)</label>
            <BaseInput
              v-model="tagsInput"
              placeholder="Contoh: RSUD, Puskesmas, Tenaga Medis"
            />
          </div>

          <!-- Image URLs (Google Drive links) -->
          <div>
            <label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 flex items-center justify-between">
              URL Gambar (Google Drive) *
              <span class="text-xs text-slate-500 dark:text-slate-400">Minimal 1, bisa multiple untuk carousel</span>
            </label>
            <div class="space-y-2">
              <div v-for="(_, index) in imageUrlInputs" :key="index" class="flex gap-2">
                <BaseInput
                  v-model="imageUrlInputs[index]"
                  placeholder="https://drive.google.com/..."
                  :error="index === 0 ? errors.image_urls : undefined"
                  class="flex-1"
                />
                <button
                  type="button"
                  @click="removeImageUrl(index)"
                  :disabled="imageUrlInputs.length <= 1"
                  class="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  title="Hapus URL"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <button type="button" @click="addImageUrl" class="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Tambah URL Gambar
              </button>
            </div>
          </div>
        </form>

        <!-- Footer Actions -->
        <div class="flex items-center justify-end gap-3 p-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <BaseButton type="button" variant="secondary" @click="handleClose">Batal</BaseButton>
          <BaseButton type="submit" form="infographic-form" :loading="false">{{ modelValue ? 'Simpan Perubahan' : 'Tambah Infografis' }}</BaseButton>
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