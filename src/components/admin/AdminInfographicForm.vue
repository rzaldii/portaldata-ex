<script setup lang="ts">
import { onUnmounted, ref, watch } from 'vue';
import type { AdminInfographic } from '@/stores/adminInfographics';
import { compressInfographicImage } from '@/utils/compressImage';

type InfographicFormData = Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>;
type ImageOrderItem = { type: 'url'; url: string } | { type: 'file'; file: File };
type InfographicFormPayload = { data: InfographicFormData; imageOrder: ImageOrderItem[] };

interface Props {
  modelValue: AdminInfographic | null;
  categories: string[];
  isOpen: boolean;
  isSaving?: boolean;
  saveError?: string;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'save', payload: InfographicFormPayload): void;
  (e: 'update', id: number, payload: InfographicFormPayload): void;
  (e: 'close'): void;
}>();

const form = ref<Omit<AdminInfographic, 'id' | 'createdAt' | 'updatedAt' | 'viewCount'>>({
  title: '',
  description: '',
  imageUrls: [],
  category: '',
  tags: [],
  isPublished: false,
});

const imageUrlInputs = ref<string[]>([]);
const selectedFiles = ref<{ file: File; previewUrl: string }[]>([]);
const imageOrder = ref<ImageOrderItem[]>([]);
const imageInputMethod = ref<'upload' | 'link'>('upload');
const imageLink = ref('');
const tagsInput = ref('');
const errors = ref<Record<string, string>>({});
const isCompressingImages = ref(false);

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
    imageUrlInputs.value = [...props.modelValue.imageUrls];
    imageOrder.value = props.modelValue.imageUrls.map((url) => ({ type: 'url', url }));
    clearSelectedFiles();
    imageInputMethod.value = 'upload';
    imageLink.value = '';
    tagsInput.value = props.modelValue.tags.join(', ');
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
    imageUrls: [],
    category: '',
    tags: [],
    isPublished: false,
  };
  imageUrlInputs.value = [];
  imageOrder.value = [];
  clearSelectedFiles();
  imageInputMethod.value = 'upload';
  imageLink.value = '';
  tagsInput.value = '';
  errors.value = {};
}

function clearSelectedFiles() {
  selectedFiles.value.forEach(({ previewUrl }) => URL.revokeObjectURL(previewUrl));
  selectedFiles.value = [];
}

function validate(): boolean {
  errors.value = {};

  if (!form.value.title.trim()) errors.value.title = 'Judul wajib diisi';
  if (!form.value.description?.trim()) errors.value.description = 'Deskripsi wajib diisi';
  if (!form.value.category) errors.value.category = 'Kategori wajib dipilih';
  if (imageUrlInputs.value.length + selectedFiles.value.length === 0) {
    errors.value.imageUrls = 'Tambahkan minimal satu gambar.';
  }

  return Object.keys(errors.value).length === 0;
}

function handleSave() {
  if (props.isSaving || isCompressingImages.value) return;
  if (!validate()) return;

  form.value.imageUrls = imageUrlInputs.value.filter((url: string) => url.trim());
  form.value.tags = tagsInput.value.split(',').map(t => t.trim()).filter(Boolean);
  const payload: InfographicFormPayload = {
    data: { ...form.value, imageUrls: [...form.value.imageUrls] },
    imageOrder: imageOrder.value.map((item) => ({ ...item })),
  };

  if (props.modelValue) {
    emit('update', props.modelValue.id, payload);
  } else {
    emit('save', payload);
  }
}

async function addSelectedFiles(event: Event) {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files ?? []);
  errors.value.upload = '';

  const accepted: File[] = [];
  let slots = Math.max(0, 10 - imageUrlInputs.value.length - selectedFiles.value.length);
  for (const file of files) {
    if (slots === 0) {
      errors.value.upload = 'Maksimal 10 gambar untuk satu infografis.';
      continue;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      errors.value.upload = 'Format yang didukung: JPEG, PNG, dan WebP.';
      continue;
    }
    if (file.size > 20 * 1024 * 1024) {
      errors.value.upload = 'Ukuran gambar sumber maksimal 20 MB.';
      continue;
    }
    accepted.push(file);
    slots -= 1;
  }

  input.value = '';
  isCompressingImages.value = true;
  for (const file of accepted) {
    try {
      const compressed = await compressInfographicImage(file);
      selectedFiles.value.push({ file: compressed, previewUrl: URL.createObjectURL(compressed) });
      imageOrder.value.push({ type: 'file', file: compressed });
      errors.value.imageUrls = '';
    } catch (error) {
      errors.value.upload = error instanceof Error ? error.message : 'Gambar gagal dikompresi.';
    }
  }
  isCompressingImages.value = false;
}

function addImageLink() {
  errors.value.link = '';
  const value = imageLink.value.trim();
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    errors.value.link = 'Masukkan URL gambar yang valid.';
    return;
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    errors.value.link = 'URL gambar harus menggunakan http atau https.';
    return;
  }
  if (imageUrlInputs.value.length + selectedFiles.value.length >= 10) {
    errors.value.link = 'Maksimal 10 gambar untuk satu infografis.';
    return;
  }
  imageUrlInputs.value.push(value);
  imageOrder.value.push({ type: 'url', url: value });
  imageLink.value = '';
  errors.value.imageUrls = '';
}

function removeSelectedFile(index: number) {
  const [removed] = selectedFiles.value.splice(index, 1);
  if (!removed) return;
  URL.revokeObjectURL(removed.previewUrl);
  const orderIndex = imageOrder.value.findIndex((item) => item.type === 'file' && item.file === removed.file);
  if (orderIndex >= 0) imageOrder.value.splice(orderIndex, 1);
}

function removeImageUrl(index: number) {
  const [removed] = imageUrlInputs.value.splice(index, 1);
  const orderIndex = imageOrder.value.findIndex((item) => item.type === 'url' && item.url === removed);
  if (orderIndex >= 0) imageOrder.value.splice(orderIndex, 1);
}

function getImagePreview(item: ImageOrderItem): string {
  if (item.type === 'url') return item.url;
  return selectedFiles.value.find(({ file }) => file === item.file)?.previewUrl ?? '';
}

function getImageLabel(item: ImageOrderItem): string {
  if (item.type === 'file') return item.file.name;
  try {
    const url = new URL(item.url);
    return `${url.hostname}${url.pathname}`;
  } catch {
    return item.url;
  }
}

function getImageDetail(item: ImageOrderItem): string {
  if (item.type === 'url') return 'Link URL';
  return `File · ${Math.max(1, Math.round(item.file.size / 1024))} KB`;
}

function removeOrderedImage(item: ImageOrderItem) {
  if (item.type === 'url') {
    const index = imageUrlInputs.value.indexOf(item.url);
    if (index >= 0) removeImageUrl(index);
    return;
  }
  const index = selectedFiles.value.findIndex(({ file }) => file === item.file);
  if (index >= 0) removeSelectedFile(index);
}

function handleClose() {
  if (props.isSaving) return;
  emit('close');
  resetForm();
}

onUnmounted(clearSelectedFiles);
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

            <div class="flex flex-col gap-2 pt-1">
              <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <label for="inf-images" class="text-[13px] font-semibold tracking-[0.1px] text-[#0b1c30]">Gambar Infografis <span class="text-[#af3009]">*</span></label>
                <span class="text-[13px] text-[#3f4848]">Bisa unggah file gambar atau tempel link URL gambar</span>
              </div>
              <div class="flex gap-1 rounded-lg border border-[#bfc8c8] bg-[#f8f9ff] p-[5px]" role="tablist" aria-label="Metode input gambar">
                <button type="button" role="tab" :aria-selected="imageInputMethod === 'upload'" :disabled="isSaving || isCompressingImages" class="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md px-3 text-[13px] font-semibold transition-colors" :class="imageInputMethod === 'upload' ? 'border border-[#bfc8c8] bg-white text-[#17595a] shadow-sm' : 'text-[#3f4848] hover:bg-white/70'" @click="imageInputMethod = 'upload'">
                  <svg class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4.5 15.5v3A1.5 1.5 0 006 20h12a1.5 1.5 0 001.5-1.5v-3" /></svg>
                  Unggah Gambar
                </button>
                <button type="button" role="tab" :aria-selected="imageInputMethod === 'link'" :disabled="isSaving || isCompressingImages" class="flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md px-3 text-[13px] font-semibold transition-colors" :class="imageInputMethod === 'link' ? 'border border-[#bfc8c8] bg-white text-[#17595a] shadow-sm' : 'text-[#3f4848] hover:bg-white/70'" @click="imageInputMethod = 'link'">
                  <svg class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10 13.5l4-4m-6.5 7H6a4 4 0 010-8h4m4-1h4a4 4 0 010 8h-4" /></svg>
                  Tambah via Link
                </button>
              </div>
              <div class="flex flex-col gap-3">
                <div v-if="imageOrder.length" class="grid grid-cols-1 gap-2 sm:grid-cols-2" aria-label="Daftar gambar infografis">
                  <article v-for="(item, index) in imageOrder" :key="`${item.type}-${index}-${item.type === 'url' ? item.url : item.file.name}`" class="flex min-w-0 items-center gap-2 rounded-xl border border-[#bfc8c8] bg-white p-2.5">
                    <img :src="getImagePreview(item)" :alt="`Pratinjau gambar ${index + 1}`" class="size-10 shrink-0 rounded-md border border-[#d9e2e2] bg-[#f1f5f5] object-cover" />
                    <div class="min-w-0 flex-1">
                      <p class="truncate text-xs font-semibold text-[#0b1c30]">{{ getImageLabel(item) }}</p>
                      <p class="mt-0.5 text-xs text-[#3f4848]">{{ getImageDetail(item) }}</p>
                    </div>
                    <button type="button" :disabled="isSaving || isCompressingImages" :aria-label="`Hapus gambar ${index + 1}`" class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f8f9ff] text-[#526166] transition-colors hover:bg-[#fee2e2] hover:text-[#9c2922] disabled:opacity-50" @click="removeOrderedImage(item)">
                      <svg class="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                    </button>
                  </article>
                </div>
                <div v-if="imageInputMethod === 'link'" class="flex flex-col gap-2 sm:flex-row">
                  <label for="inf-image-link" class="sr-only">URL gambar</label>
                  <input id="inf-image-link" v-model="imageLink" type="url" placeholder="https://contoh.go.id/gambar-infografis.jpg" :disabled="isSaving || imageUrlInputs.length + selectedFiles.length >= 10" class="min-h-11 min-w-0 flex-1 rounded-lg border border-[#bfc8c8] bg-white px-3 text-sm text-[#303841] placeholder:text-[#94a3b8] outline-none transition-colors focus:border-[#17595a] focus:ring-2 focus:ring-[#17595a]/15 disabled:bg-[#f8f9ff]" @keydown.enter.prevent="addImageLink" />
                  <button type="button" :disabled="isSaving || imageUrlInputs.length + selectedFiles.length >= 10" class="min-h-11 shrink-0 rounded-lg bg-[#4e9090] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#3d7373] disabled:cursor-not-allowed disabled:opacity-50" @click="addImageLink">Tambah Link</button>
                </div>
                <p v-if="errors.link" role="alert" class="text-xs leading-4 text-[#d00000]">{{ errors.link }}</p>
                <label v-if="imageInputMethod === 'upload'" for="inf-images" class="flex min-h-[96px] cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-[#bfc8c8] bg-[#f8f9ff] p-[18px] text-center transition-colors hover:bg-[#f1f5fb] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#17595a]" :class="isCompressingImages ? 'pointer-events-none opacity-60' : ''">
                  <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 16.5V3.75m0 0L7.5 8.25M12 3.75l4.5 4.5M4.5 15v4.125c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V15" />
                  </svg>
                  <span class="text-[13px] font-semibold text-[#17595a]">{{ isCompressingImages ? 'Mengompresi gambar…' : 'Pilih gambar dari perangkat' }}</span>
                  <span class="text-[12px] text-[#3f4848]">Format JPEG, PNG, WebP · otomatis dikompresi</span>
                  <input id="inf-images" type="file" accept="image/jpeg,image/png,image/webp" multiple class="sr-only" :disabled="isSaving || isCompressingImages || imageInputMethod !== 'upload'" @change="addSelectedFiles" />
                </label>
                <p v-if="imageUrlInputs.length + selectedFiles.length >= 10" class="text-xs leading-4 text-[#64748b]">Batas 10 gambar per infografis tercapai.</p>
                <p v-if="errors.imageUrls" class="text-xs leading-4 text-[#d00000]">{{ errors.imageUrls }}</p>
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
            :disabled="isSaving || isCompressingImages"
            class="rounded-lg px-5 py-2.5 text-sm leading-5 text-[#303841] hover:bg-[#e9edf1] transition-colors cursor-pointer"
            @click="handleClose"
          >
            Batal
          </button>
          <button
            type="submit"
            form="infographic-form"
            :disabled="isSaving || isCompressingImages"
            class="rounded-lg px-6 py-2.5 text-sm font-bold leading-5 text-white bg-[#4e9090] hover:bg-[#3d7373] shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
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
