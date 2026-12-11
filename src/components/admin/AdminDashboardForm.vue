<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue';
import type { DashboardApi } from '@/api/dashboard.api';
import { getDashboardImageUrl } from '@/api/dashboard.api';
import { compressImage } from '@/utils/compressImage';

type DashboardFormData = Omit<DashboardApi, 'id' | 'createdAt' | 'updatedAt' | 'imageUrl'>;
type DashboardFormPayload = { data: DashboardFormData; files: File[] };

interface Props {
  modelValue: DashboardApi | null;
  isOpen: boolean;
  isSaving?: boolean;
  saveError?: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'save', payload: DashboardFormPayload): void;
  (e: 'update', id: number, payload: DashboardFormPayload): void;
  (e: 'close'): void;
}>();

const form = ref<DashboardFormData>({
  title: '',
  description: '',
  url: '',
  imagePath: '',
  status: false,
});

const existingImage = ref<{ imagePath: string; imageUrl: string } | null>(null);
const selectedFile = ref<{ file: File; previewUrl: string } | null>(null);
const errors = ref<Record<string, string>>({});
const isCompressingImages = ref(false);

const inputClass =
  'w-full bg-white border rounded-lg px-[15px] py-[11px] text-sm leading-5 text-[#303841] placeholder:text-[#6b7280] shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-[#4e9090]';

watch(() => props.isOpen, (open: boolean) => {
  if (open && props.modelValue) {
    form.value = {
      title: props.modelValue.title,
      description: props.modelValue.description,
      url: props.modelValue.url,
      imagePath: props.modelValue.imagePath,
      status: props.modelValue.status,
    };
    existingImage.value = props.modelValue.imagePath || props.modelValue.imageUrl
      ? { imagePath: props.modelValue.imagePath ?? '', imageUrl: props.modelValue.imageUrl ?? '' }
      : null;
    clearSelectedFile();
    errors.value = {};
  } else if (open) {
    resetForm();
  } else {
    resetForm();
  }
});

function resetForm() {
  form.value = {
    title: '',
    description: '',
    url: '',
    imagePath: '',
    status: false,
  };
  existingImage.value = null;
  clearSelectedFile();
  errors.value = {};
}

function clearSelectedFile() {
  if (selectedFile.value) URL.revokeObjectURL(selectedFile.value.previewUrl);
  selectedFile.value = null;
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.title.trim()) errors.value.title = 'Judul wajib diisi';
  if (!form.value.description?.trim()) errors.value.description = 'Deskripsi wajib diisi';
  if (!form.value.url.trim()) errors.value.url = 'URL wajib diisi';
  if (!existingImage.value && !selectedFile.value) {
    errors.value.image = 'Gambar wajib diunggah';
  }

  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (props.isSaving || isCompressingImages.value) return;
  if (!validate()) return;

  const payload: DashboardFormPayload = {
    data: {
      title: form.value.title,
      description: form.value.description,
      url: form.value.url,
      status: form.value.status,
      imagePath: existingImage.value?.imagePath ?? '',
    },
    files: selectedFile.value ? [selectedFile.value.file] : [],
  };

  if (props.modelValue) {
    emit('update', props.modelValue.id, payload);
  } else {
    emit('save', payload);
  }
}

async function addSelectedFiles(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  errors.value.upload = '';
  input.value = '';
  if (!file) return;

  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    errors.value.upload = 'Format yang didukung: JPEG, PNG, dan WebP.';
    return;
  }
  if (file.size > 20 * 1024 * 1024) {
    errors.value.upload = 'Ukuran gambar sumber maksimal 20 MB.';
    return;
  }

  isCompressingImages.value = true;
  try {
    const compressed = await compressImage(file);
    clearSelectedFile();
    selectedFile.value = { file: compressed, previewUrl: URL.createObjectURL(compressed) };
  } catch (error) {
    errors.value.upload = error instanceof Error ? error.message : 'Gambar gagal dikompresi.';
  } finally {
    isCompressingImages.value = false;
  }
}

function removeSelectedFile() {
  clearSelectedFile();
}

function removeExistingImage() {
  existingImage.value = null;
}

function handleClose() {
  if (props.isSaving) return;
  emit('close');
  resetForm();
}

onUnmounted(clearSelectedFile);
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="fixed inset-0 z-[2000] flex items-center justify-center p-4" @click.self="handleClose">
      <div class="absolute inset-0 bg-[#d9d9d9]/30" />
      <div class="relative w-[614px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] bg-white border border-[#f1f5f9] rounded-2xl shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] flex flex-col overflow-hidden">
        <!-- Header -->
        <div class="flex items-center justify-between px-7 pt-5 pb-[21px] border-b border-[#f1f5f9] shrink-0">
          <h2 class="text-2xl font-semibold leading-7 tracking-[-0.5px] text-[#303841]">
            {{ modelValue ? 'Edit Dashboard' : 'Tambah Dashboard' }}
          </h2>
            <button
            type="button"
              :disabled="isSaving"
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
        <form id="dashboard-form" class="flex-1 min-h-0 overflow-y-auto px-7 py-6" @submit.prevent="handleSave">
          <div class="flex flex-col gap-5">
            <!-- Judul -->
            <div class="flex flex-col gap-1.5">
              <label for="dash-title" class="text-sm font-bold leading-5 text-[#303841]">Judul <span class="text-[#ff5722]">*</span></label>
              <input
                id="dash-title"
                v-model="form.title"
                type="text"
                placeholder="Contoh: Visualisasi Penduduk Kabupaten Malang"
                :class="[inputClass, errors.title ? 'border-[#d00000]' : 'border-[#cbd5e1]']"
              />
              <p v-if="errors.title" class="text-xs leading-4 text-[#d00000]">{{ errors.title }}</p>
            </div>

            <!-- Deskripsi -->
            <div class="flex flex-col gap-1.5">
              <label for="dash-description" class="text-sm font-bold leading-5 text-[#303841]">Deskripsi <span class="text-[#ff5722]">*</span></label>
              <textarea
                id="dash-description"
                v-model="form.description"
                rows="1"
                placeholder="Deskripsi singkat mengenai dashboard"
                :class="[inputClass, errors.description ? 'border-[#d00000]' : 'border-[#cbd5e1]', 'resize-none']"
              />
              <p v-if="errors.description" class="text-xs leading-4 text-[#d00000]">{{ errors.description }}</p>
            </div>

            <!-- URL -->
            <div class="flex flex-col gap-1.5">
              <label for="dash-url" class="text-sm font-bold leading-5 text-[#303841]">URL <span class="text-[#ff5722]">*</span></label>
              <input
                id="dash-url"
                v-model="form.url"
                type="text"
                placeholder="https://contoh.com/dashboard atau /dashboard/slug"
                :class="[inputClass, errors.url ? 'border-[#d00000]' : 'border-[#cbd5e1]']"
              />
              <p v-if="errors.url" class="text-xs leading-4 text-[#d00000]">{{ errors.url }}</p>
            </div>

            <!-- Gambar -->
            <div class="flex flex-col gap-2.5 pt-1">
              <div class="flex items-center justify-between gap-4">
                <label for="dash-image" class="text-sm font-bold leading-5 text-[#303841]">Gambar Dashboard <span class="text-[#ff5722]">*</span></label>
                <span class="text-right text-xs leading-4 text-[#64748b]">JPEG, PNG, WebP · otomatis dikompresi</span>
              </div>
              <div class="flex flex-col gap-3">
                <div v-if="existingImage || selectedFile" class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div v-if="existingImage" class="group relative overflow-hidden rounded-lg border border-[#d8e2e0] bg-[#f6f8f7]">
                    <img :src="getDashboardImageUrl(existingImage.imageUrl || existingImage.imagePath)" :alt="`Gambar dashboard ${form.title}`" class="aspect-[4/3] w-full object-cover" />
                    <button
                      type="button"
                      :disabled="isSaving"
                      @click="removeExistingImage"
                      aria-label="Hapus gambar tersimpan"
                      class="absolute right-2 top-2 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-[#9c2922] shadow-sm hover:bg-white disabled:opacity-50"
                    >
                      <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <span class="block truncate px-2 py-1.5 text-[11px] text-[#53696c]">Gambar tersimpan</span>
                  </div>
                  <div v-if="selectedFile" class="group relative overflow-hidden rounded-lg border border-[#a9c9c2] bg-[#f1f8f5]">
                    <img :src="selectedFile.previewUrl" :alt="`Pratinjau ${selectedFile.file.name}`" class="aspect-[4/3] w-full object-cover" />
                    <button
                      type="button"
                      :disabled="isSaving"
                      @click="removeSelectedFile"
                      :aria-label="`Hapus ${selectedFile.file.name}`"
                      class="absolute right-2 top-2 inline-flex size-10 items-center justify-center rounded-full bg-white/95 text-[#9c2922] shadow-sm hover:bg-white disabled:opacity-50"
                    >
                      <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>
                    </button>
                    <span class="block truncate px-2 py-1.5 text-[11px] text-[#53696c]">{{ selectedFile.file.name }}</span>
                  </div>
                </div>
                <label v-if="!existingImage && !selectedFile" for="dash-image" class="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#9bbeba] bg-[#f8fbfa] px-4 py-3 text-sm font-semibold text-[#287c67] transition-colors hover:bg-[#eef6f3] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#287c67]" :class="(isCompressingImages || isSaving) ? 'pointer-events-none opacity-60' : ''">
                  <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V3.75m0 0L7.5 8.25M12 3.75l4.5 4.5M4.5 15v4.125c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V15" />
                  </svg>
                  {{ isCompressingImages ? 'Mengompresi gambar…' : 'Pilih gambar dari perangkat' }}
                  <input id="dash-image" type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" :disabled="isSaving || isCompressingImages" @change="addSelectedFiles" />
                </label>
                <p v-if="errors.image" class="text-xs leading-4 text-[#d00000]">{{ errors.image }}</p>
                <p v-if="errors.upload" role="alert" class="text-xs leading-4 text-[#d00000]">{{ errors.upload }}</p>
                <p v-if="saveError" role="alert" class="rounded-lg border border-[#fecaca] bg-[#fff5f5] px-3 py-2 text-xs leading-5 text-[#991b1b]">{{ saveError }}</p>
              </div>
            </div>
          </div>
        </form>

        <!-- Footer -->
        <div class="flex items-center justify-end gap-3 px-7 pt-[17px] pb-4 border-t border-[#f1f5f9] bg-[rgba(248,250,252,0.7)] shrink-0">
          <button
            type="button"
            class="rounded-lg px-5 py-2.5 text-sm leading-5 text-[#303841] hover:bg-[#e9edf1] transition-colors cursor-pointer"
            :disabled="isSaving || isCompressingImages"
            @click="handleClose"
          >
            Batal
          </button>
          <button
            type="submit"
            form="dashboard-form"
            class="rounded-lg px-6 py-2.5 text-sm font-bold leading-5 text-white bg-[#4e9090] hover:bg-[#3d7373] disabled:opacity-60 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
            :disabled="isSaving || isCompressingImages"
          >
            {{ isCompressingImages ? 'Mengompresi gambar…' : isSaving ? 'Mengunggah & menyimpan…' : 'Simpan Perubahan' }}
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
