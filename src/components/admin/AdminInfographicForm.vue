<script setup lang="ts">
import { ref, watch } from 'vue';
import type { AdminInfographic } from '@/stores/adminInfographics';

interface Props {
  modelValue: AdminInfographic | null;
  categories: string[];
  isOpen: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'save', data: Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>): void;
  (e: 'update', id: number, data: Partial<AdminInfographic>): void;
  (e: 'close'): void;
}>();

const form = ref<Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>>({
  title: '',
  description: '',
  imageUrls: [''],
  category: '',
  tags: [],
  isPublished: false,
});

const imageUrlInputs = ref<string[]>(['']);
const tagsInput = ref('');
const errors = ref<Record<string, string>>({});

// Shared field styling from the admin design (light, teal focus ring)
const inputClass =
  'w-full bg-white border rounded-lg px-[15px] py-[11px] text-sm leading-5 text-[#303841] placeholder:text-[#6b7280] shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-[#4e9090]';

watch(() => props.isOpen, (open: boolean) => {
  if (open && props.modelValue) {
    form.value = {
      title: props.modelValue.title,
      description: props.modelValue.description,
      imageUrls: [...props.modelValue.imageUrls],
      category: props.modelValue.category,
      tags: [...props.modelValue.tags],
      isPublished: props.modelValue.isPublished,
    };
    imageUrlInputs.value = props.modelValue.imageUrls.length > 0 ? [...props.modelValue.imageUrls] : [''];
    tagsInput.value = props.modelValue.tags.join(', ');
  } else if (open) {
    resetForm();
  }
});

function resetForm() {
  form.value = {
    title: '',
    description: '',
    imageUrls: [''],
    category: '',
    tags: [],
    isPublished: false,
  };
  imageUrlInputs.value = [''];
  tagsInput.value = '';
  errors.value = {};
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.title.trim()) errors.value.title = 'Judul wajib diisi';
  if (!form.value.description?.trim()) errors.value.description = 'Deskripsi wajib diisi';
  if (!form.value.category) errors.value.category = 'Kategori wajib dipilih';
  if (!imageUrlInputs.value.some((u) => u.trim())) {
    errors.value.imageUrls = 'Minimal satu URL gambar wajib diisi';
  }

  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (!validate()) return;

  form.value.imageUrls = imageUrlInputs.value.filter((u: string) => u.trim());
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
      <div class="absolute inset-0 bg-[#d9d9d9]/30" />
      <div class="relative w-[614px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] bg-white border border-[#f1f5f9] rounded-2xl shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden">
        <!-- Header -->
        <div class="flex items-center justify-between px-7 pt-5 pb-[21px] border-b border-[#f1f5f9] shrink-0">
          <h2 class="text-2xl font-semibold leading-7 tracking-[-0.5px] text-[#303841]">
            {{ modelValue ? 'Edit Infografis' : 'Tambah Infografis' }}
          </h2>
          <button
            type="button"
            class="p-1.5 rounded-lg text-[#64748b] hover:bg-[#f2f1ef] hover:text-[#303841] transition-colors cursor-pointer"
            aria-label="Tutup dialog"
            @click="handleClose"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Body -->
        <form id="infographic-form" class="flex-1 min-h-0 overflow-y-auto px-7 py-6" @submit.prevent="handleSave">
          <div class="flex flex-col gap-5">
            <!-- Judul -->
            <div class="flex flex-col gap-1.5">
              <label for="inf-title" class="text-sm font-bold leading-5 text-[#303841]">Judul <span class="text-[#ff5722]">*</span></label>
              <input
                id="inf-title"
                v-model="form.title"
                type="text"
                placeholder="Contoh: infografis kesehatan di kabupaten malang"
                :class="[inputClass, errors.title ? 'border-[#d00000]' : 'border-[#cbd5e1]']"
              />
              <p v-if="errors.title" class="text-xs leading-4 text-[#d00000]">{{ errors.title }}</p>
            </div>

            <!-- Deskripsi -->
            <div class="flex flex-col gap-1.5">
              <label for="inf-description" class="text-sm font-bold leading-5 text-[#303841]">Deskripsi <span class="text-[#ff5722]">*</span></label>
              <textarea
                id="inf-description"
                v-model="form.description"
                rows="1"
                placeholder="deskripsi singkat mengenai infografis"
                :class="[inputClass, errors.description ? 'border-[#d00000]' : 'border-[#cbd5e1]', 'resize-none']"
              />
              <p v-if="errors.description" class="text-xs leading-4 text-[#d00000]">{{ errors.description }}</p>
            </div>

            <!-- Kategori -->
            <div class="flex flex-col gap-1.5">
              <label for="inf-category" class="text-sm font-bold leading-5 text-[#303841]">Kategori <span class="text-[#ff5722]">*</span></label>
              <div class="relative">
                <select
                  id="inf-category"
                  v-model="form.category"
                  :class="[inputClass, 'appearance-none pr-[41px] cursor-pointer', errors.category ? 'border-[#d00000]' : 'border-[#cbd5e1]']"
                >
                  <option value="" disabled>kategori</option>
                  <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
                </select>
                <svg class="absolute right-[14px] top-1/2 -translate-y-1/2 w-4 h-4 text-[#303841] pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
              <p v-if="errors.category" class="text-xs leading-4 text-[#d00000]">{{ errors.category }}</p>
            </div>

            <!-- Tag -->
            <div class="flex flex-col gap-1.5">
              <label for="inf-tags" class="text-sm font-bold leading-5 text-[#303841]">Tag (pisahkan dengan koma)</label>
              <input
                id="inf-tags"
                v-model="tagsInput"
                type="text"
                placeholder="contoh: Penduduk, Kepadatan"
                :class="[inputClass, 'border-[#cbd5e1]']"
              />
            </div>

            <!-- URL Gambar (multi-input untuk carousel) -->
            <div class="flex flex-col gap-2.5 pt-1">
              <div class="flex items-center justify-between gap-4">
                <label class="text-sm font-bold leading-5 text-[#303841] whitespace-nowrap">URL Gambar (Google Drive) <span class="text-[#ff5722]">*</span></label>
                <span class="text-xs leading-4 text-[#94a3b8] whitespace-nowrap">Minimal 1, bisa multiple untuk carousel</span>
              </div>
              <div class="flex flex-col gap-2">
                <div v-for="(_, index) in imageUrlInputs" :key="index" class="flex items-center gap-2">
                  <input
                    v-model="imageUrlInputs[index]"
                    type="text"
                    placeholder="https://drive.google.com/..."
                    :class="[inputClass, index === 0 && errors.imageUrls ? 'border-[#d00000]' : 'border-[#cbd5e1]']"
                  />
                  <button
                    type="button"
                    @click="removeImageUrl(index)"
                    :disabled="imageUrlInputs.length <= 1"
                    class="size-9 shrink-0 rounded-lg flex items-center justify-center text-[#94a3b8] hover:text-[#d00000] hover:bg-[#fee2e2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title="Hapus URL"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p v-if="errors.imageUrls" class="text-xs leading-4 text-[#d00000]">{{ errors.imageUrls }}</p>
                <button
                  type="button"
                  @click="addImageUrl"
                  class="mt-1 self-start flex items-center gap-1.5 text-sm font-bold leading-5 text-[#4e9090] hover:text-[#3d7373] transition-colors cursor-pointer"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Tambah URL Gambar
                </button>
              </div>
            </div>
          </div>
        </form>

        <!-- Footer -->
        <div class="flex items-center justify-end gap-3 px-7 pt-[17px] pb-4 border-t border-[#f1f5f9] bg-[rgba(248,250,252,0.7)] shrink-0">
          <button
            type="button"
            class="rounded-lg px-5 py-2.5 text-sm leading-5 text-[#303841] hover:bg-[#e9edf1] transition-colors cursor-pointer"
            @click="handleClose"
          >
            Batal
          </button>
          <button
            type="submit"
            form="infographic-form"
            class="rounded-lg px-6 py-2.5 text-sm font-bold leading-5 text-white bg-[#4e9090] hover:bg-[#3d7373] shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
          >
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease-out;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
