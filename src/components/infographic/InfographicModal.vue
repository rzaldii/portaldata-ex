<script setup lang="ts">
import type { ApiInfographic } from '@/api/infographic.api';
import { onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{
  infographic: ApiInfographic | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'download', url: string, filename: string): void;
}>();

const currentIndex = ref(0);
const isFullscreen = ref(false);

function closeModal() {
  currentIndex.value = 0;
  isFullscreen.value = false;
  emit('close');
}

function goToPrevious() {
  if (props.infographic) {
    currentIndex.value = (currentIndex.value - 1 + props.infographic.image_urls.length) % props.infographic.image_urls.length;
  }
}

function goToNext() {
  if (props.infographic) {
    currentIndex.value = (currentIndex.value + 1) % props.infographic.image_urls.length;
  }
}

function goToIndex(index: number) {
  currentIndex.value = index;
}

function handleKeydown(event: KeyboardEvent) {
  if (!props.isOpen) return;

  switch (event.key) {
    case 'Escape':
      closeModal();
      break;
    case 'ArrowLeft':
      goToPrevious();
      break;
    case 'ArrowRight':
      goToNext();
      break;
    case 'f':
      toggleFullscreen();
      break;
  }
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value;
  if (isFullscreen.value) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

async function handleDownload() {
  if (!props.infographic) return;

  const currentUrl = props.infographic.image_urls[currentIndex.value];
  const filename = `${props.infographic.title.replace(/\s+/g, '_')}_${currentIndex.value + 1}.jpg`;

  try {
    const response = await fetch(currentUrl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  } catch (error) {
    console.error('Download failed:', error);
    // Fallback: open in new tab
    window.open(currentUrl, '_blank');
  }
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatViewCount(count: number): string {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
  return count.toString();
}

onMounted(() => {
  if (props.isOpen) {
    document.addEventListener('keydown', handleKeydown);
    document.body.style.overflow = 'hidden';
  }
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.addEventListener('keydown', handleKeydown);
    document.body.style.overflow = 'hidden';
    currentIndex.value = 0;
  } else {
    document.removeEventListener('keydown', handleKeydown);
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="fixed inset-0 z-[2000] flex items-center justify-center p-4" @click.self="closeModal">
      <!-- Backdrop - click to close -->
      <div
        class="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        :class="{ 'opacity-0': !isOpen, 'opacity-100': isOpen }"
      />

      <!-- Modal Container - Side by side layout -->
      <div
        class="relative w-full max-w-6xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        :class="{
          'fixed inset-0 max-w-full max-h-full rounded-none md:flex-row': isFullscreen
        }"
        @click.stop
      >
        <!-- LEFT SIDE: Carousel (60% on desktop) -->
        <div class="relative w-full md:w-3/5 flex flex-col min-h-0">
          <!-- Header for carousel area -->
          <div class="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
            <div class="flex items-center gap-3 min-w-0">
              <span
                class="px-2.5 py-1 text-xs font-medium text-white rounded-full shadow-sm whitespace-nowrap flex-shrink-0"
                :style="{ backgroundColor: 'var(--primary)' }"
              >
                {{ infographic?.category }}
              </span>
              <h2 class="font-bold text-slate-900 dark:text-white text-lg truncate">
                {{ infographic?.title }}
              </h2>
            </div>
            <div class="flex items-center gap-2">
              <!-- Fullscreen toggle -->
              <button
                type="button"
                class="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                :title="isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'"
                @click="toggleFullscreen"
              >
                <svg v-if="!isFullscreen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>

              <!-- Download current image -->
              <button
                type="button"
                class="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                title="Unduh gambar ini"
                @click="handleDownload"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>

              <!-- Close button -->
              <button
                type="button"
                class="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Tutup (Esc)"
                @click="closeModal"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Carousel Area - Light background -->
          <div class="flex-1 relative overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center min-h-0 p-4 md:p-6">
            <!-- Previous button -->
            <button
              v-if="infographic && infographic.image_urls.length > 1"
              type="button"
              class="absolute left-3 md:left-6 z-10 p-3 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-300 shadow-lg hover:bg-white dark:hover:bg-slate-900 transition-colors opacity-0 group-hover:opacity-100"
              @click="goToPrevious"
              aria-label="Gambar sebelumnya"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <!-- Image Container -->
            <div class="relative w-full h-full flex items-center justify-center group" style="touch-action: pan-y;">
              <img
                v-if="infographic"
                :src="infographic.image_urls[currentIndex]"
                :alt="`${infographic.title} - Halaman ${currentIndex + 1} dari ${infographic.image_urls.length}`"
                class="max-w-full max-h-[70vh] md:max-h-[80vh] object-contain"
                loading="lazy"
              />

              <!-- Loading placeholder -->
              <div v-else class="flex items-center justify-center text-slate-500 dark:text-slate-400">
                <div class="animate-spin rounded-full h-10 w-10 border-3 border-slate-300 dark:border-slate-600 border-t-primary-600"></div>
              </div>
            </div>

            <!-- Next button -->
            <button
              v-if="infographic && infographic.image_urls.length > 1"
              type="button"
              class="absolute right-3 md:right-6 z-10 p-3 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-300 shadow-lg hover:bg-white dark:hover:bg-slate-900 transition-colors opacity-0 group-hover:opacity-100"
              @click="goToNext"
              aria-label="Gambar selanjutnya"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <!-- Image Counter -->
            <div v-if="infographic && infographic.image_urls.length > 1" class="absolute bottom-3 left-1/2 -translate-x-1/2">
              <span class="px-3 py-1.5 bg-white/95 dark:bg-slate-900/95 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-full shadow-lg">
                {{ currentIndex + 1 }} / {{ infographic.image_urls.length }}
              </span>
            </div>
          </div>

          <!-- Thumbnail Navigation -->
          <div
            v-if="infographic && infographic.image_urls.length > 1"
            class="flex-shrink-0 px-4 py-3 border-t border-slate-200 dark:border-slate-700"
          >
            <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center" role="tablist" aria-label="Navigasi halaman">
              <button
                v-for="(url, index) in infographic.image_urls"
                :key="index"
                type="button"
                role="tab"
                :aria-selected="index === currentIndex"
                :aria-label="`Halaman ${index + 1}`"
                class="flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all"
                :class="{
                  'border-primary-600 dark:border-primary-400 ring-2 ring-primary-500/50': index === currentIndex,
                  'border-transparent hover:border-primary-300 dark:hover:border-primary-600': index !== currentIndex,
                }"
                @click="goToIndex(index)"
              >
                <img
                  :src="url"
                  :alt="`Pratinjau halaman ${index + 1}`"
                  class="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            </div>
          </div>
        </div>

        <!-- RIGHT SIDE: Description Panel (40% on desktop) -->
        <div
          v-if="infographic"
          class="w-full md:w-2/5 flex flex-col min-h-0 border-l border-slate-200 dark:border-slate-700 md:border-l"
        >
          <div class="flex-1 overflow-y-auto p-4 md:p-6">
            <h3 class="font-semibold text-slate-900 dark:text-white mb-4">Deskripsi</h3>
            <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line mb-6">
              {{ infographic.description }}
            </p>

            <!-- Tags -->
            <div class="mb-6" v-if="infographic.tags.length > 0">
              <h4 class="font-medium text-slate-700 dark:text-slate-300 text-sm mb-3">Tag</h4>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tag in infographic.tags"
                  :key="tag"
                  class="px-2.5 py-1 text-xs rounded bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Metadata -->
            <div class="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-slate-500 dark:text-slate-500">Dipublikasikan</span>
                <span class="text-slate-700 dark:text-slate-300 font-medium">{{ formatDate(infographic.created_at) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500 dark:text-slate-500">Diperbarui</span>
                <span class="text-slate-700 dark:text-slate-300 font-medium">{{ formatDate(infographic.updated_at) }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500 dark:text-slate-500">Jumlah Gambar</span>
                <span class="text-slate-700 dark:text-slate-300 font-medium">{{ infographic.image_urls.length }} halaman</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="text-slate-500 dark:text-slate-500">Dilihat</span>
                <span class="text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {{ formatViewCount(infographic.view_count) }}
                </span>
              </div>
            </div>
          </div>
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

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Smooth scroll for thumbnail nav */
.overflow-x-auto {
  scroll-behavior: smooth;
}
</style>