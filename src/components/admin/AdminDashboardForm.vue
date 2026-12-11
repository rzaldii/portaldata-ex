<script setup lang="ts">
import { ref, watch } from 'vue';
import type { DashboardApi, CreateDashboardInput } from '@/api/dashboard.api';
import { uploadDashboardImage, getDashboardImageUrl } from '@/api/dashboard.api';

interface Props {
  modelValue: DashboardApi | null;
  isOpen: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'save', data: CreateDashboardInput): void;
  (e: 'update', id: number, data: Partial<DashboardApi>): void;
  (e: 'close'): void;
}>();

const form = ref<Omit<DashboardApi, 'id' | 'createdAt' | 'updatedAt'>>({
  title: '',
  description: '',
  url: '',
  imagePath: '',
  imageUrl: '',
  status: false,
});

const selectedFile = ref<File | null>(null);
const isUploading = ref(false);
const errors = ref<Record<string, string>>({});

const inputClass =
  'w-full bg-white border rounded-lg px-[15px] py-[11px] text-sm leading-5 text-[#303841] placeholder:text-[#6b7280] shadow-[0_1px_2px_rgba(0,0,0,0.05)] outline-none transition-colors focus:border-[#4e9090]';

watch(() => props.isOpen, (open: boolean) => {
  if (open && props.modelValue) {
    form.value = {
      title: props.modelValue.title,
      description: props.modelValue.description,
      url: props.modelValue.url,
      imagePath: props.modelValue.imagePath,
      imageUrl: props.modelValue.imageUrl,
      status: form.value.status,
    };
    selectedFile.value = null;
    errors.value = {};
  } else if (open) {
    resetForm();
  }
});

function resetForm() {
  form.value = {
    title: '',
    description: '',
    url: '',
    imagePath: '',
    imageUrl: '',
    status: false,
  };
  selectedFile.value = null;
  errors.value = {};
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.title.trim()) errors.value.title = 'Judul wajib diisi';
  if (!form.value.description?.trim()) errors.value.description = 'Deskripsi wajib diisi';
  if (!form.value.url.trim()) errors.value.url = 'URL wajib diisi';
  if (!props.modelValue && !selectedFile.value && !form.value.imagePath) {
    errors.value.image = 'Gambar wajib diunggah';
  }

  return Object.keys(errors.value).length === 0;
}

async function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    errors.value.image = 'File harus berupa gambar';
    return;
  }

  // Tandai file sebagai terpilih terlebih dahulu agar validasi tetap jalan
  // meski upload gagal (mis. endpoint belum tersedia). imagePath baru diisi
  // setelah upload sukses.
  selectedFile.value = file;

  isUploading.value = true;
  errors.value.image = '';
  try {
    const result = await uploadDashboardImage(file);
    form.value.imagePath = result.imagePath;
    form.value.imageUrl = result.imageUrl;
  } catch (err: any) {
    errors.value.image = err.response?.data?.message ?? 'Gagal mengunggah gambar';
  } finally {
    isUploading.value = false;
  }
}

function removeFile() {
  selectedFile.value = null;
  // Selalu kosongkan gambar lama (baik create maupun edit) agar input file muncul
  form.value.imagePath = '';
  form.value.imageUrl = '';
}

function handleSave() {
  if (!validate()) return;

  if (props.modelValue) {
    const updateData: Partial<DashboardApi> = {
      title: form.value.title,
      description: form.value.description,
      url: form.value.url,
    };
    if (form.value.imagePath) {
      updateData.imagePath = form.value.imagePath;
    }
    emit('update', props.modelValue.id, updateData);
  } else {
    emit('save', {
      title: form.value.title,
      description: form.value.description,
      url: form.value.url,
      imagePath: form.value.imagePath,
    });
  }
  // Jangan emit('close') di sini. Popup ditutup oleh view hanya setelah save berhasil.
  // Jika save gagal, popup tetap terbuka agar user dapat memperbaiki dan mencoba kembali.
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
            {{ modelValue ? 'Edit Dashboard' : 'Tambah Dashboard' }}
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
                rows="2"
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
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-bold leading-5 text-[#303841] whitespace-nowrap">Gambar <span class="text-[#ff5722]">*</span></label>
              <div class="flex flex-col gap-2">
                <div v-if="!selectedFile && (form.imageUrl || form.imagePath)" class="flex items-center gap-2">
                  <img
                    :src="getDashboardImageUrl(form.imageUrl || form.imagePath)"
                    :alt="form.title"
                    class="h-32 w-48 object-cover rounded-lg border border-[#cbd5e1]"
                  />
                  <button
                    type="button"
                    @click="removeFile"
                    class="text-xs font-medium text-[#d00000] hover:underline"
                  >
                    Ganti gambar
                  </button>
                </div>
                <div v-else class="relative group">
                  <input
                    id="dash-image"
                    ref="fileInput"
                    type="file"
                    accept="image/*"
                    @change="handleFileChange"
                    class="block w-full text-sm text-[#6b7280] file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#4e9090] file:text-white hover:file:bg-[#3d7373] cursor-pointer"
                  />
                  <p v-if="errors.image" class="text-xs leading-4 text-[#d00000]">{{ errors.image }}</p>
                  <p v-if="isUploading" class="text-xs leading-4 text-[#6b7280]">Mengunggah gambar...</p>
                </div>
              </div>
            </div>
          </div>
        </form>

        <!-- Footer -->
        <div class="flex items-center justify-end gap-3 px-7 pt-[17px] pb-4 border-t border-[#f1f5f9] bg-[rgba(248,250,252,0.7)] shrink-0">
          <button
            type="button"
            class="rounded-lg px-5 py-2.5 text-sm leading-5 text-[#303841] hover:bg-[#e9edf1] transition-colors cursor-pointer"
            :disabled="isUploading"
            @click="handleClose"
          >
            Batal
          </button>
          <button
            type="submit"
            form="dashboard-form"
            class="rounded-lg px-6 py-2.5 text-sm font-bold leading-5 text-white bg-[#4e9090] hover:bg-[#3d7373] disabled:opacity-60 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
            :disabled="isUploading"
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
