<script setup lang="ts">
import type { ApiInfographic } from '@/api/infographic.api';
import { onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{
  infographic: ApiInfographic | null;
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const currentIndex = ref(0);
const isFullscreen = ref(false);
const zoomLevel = ref(1);
const minZoom = 1;
const maxZoom = 3;
const zoomStep = 0.25;
const viewerRef = ref<HTMLDivElement | null>(null);
const posterRef = ref<HTMLDivElement | null>(null);
const panOffset = ref({ x: 0, y: 0 });
const isDragging = ref(false);
const dragStart = ref({ pointerX: 0, pointerY: 0, panX: 0, panY: 0 });

function resetPan() {
  panOffset.value = { x: 0, y: 0 };
  isDragging.value = false;
}

function closeModal() {
  currentIndex.value = 0;
  isFullscreen.value = false;
  zoomLevel.value = 1;
  resetPan();
  emit('close');
}

function goToPrevious() {
  if (props.infographic) {
    currentIndex.value = (currentIndex.value - 1 + props.infographic.imageUrls.length) % props.infographic.imageUrls.length;
    zoomLevel.value = 1;
    resetPan();
  }
}

function goToNext() {
  if (props.infographic) {
    currentIndex.value = (currentIndex.value + 1) % props.infographic.imageUrls.length;
    zoomLevel.value = 1;
    resetPan();
  }
}

function goToIndex(index: number) {
  currentIndex.value = index;
  zoomLevel.value = 1;
  resetPan();
}

function zoomIn() {
  zoomLevel.value = Math.min(maxZoom, Number((zoomLevel.value + zoomStep).toFixed(2)));
}

function zoomOut() {
  zoomLevel.value = Math.max(minZoom, Number((zoomLevel.value - zoomStep).toFixed(2)));
  if (zoomLevel.value === minZoom) resetPan();
}

function resetZoom() {
  zoomLevel.value = 1;
  resetPan();
}

function constrainPan(x: number, y: number) {
  const viewer = viewerRef.value;
  const poster = posterRef.value;
  if (!viewer || !poster) return { x, y };

  const viewerStyle = window.getComputedStyle(viewer);
  const availableWidth = viewer.clientWidth - parseFloat(viewerStyle.paddingLeft) - parseFloat(viewerStyle.paddingRight);
  const availableHeight = viewer.clientHeight - parseFloat(viewerStyle.paddingTop) - parseFloat(viewerStyle.paddingBottom);
  const maxX = Math.max(0, (poster.offsetWidth * zoomLevel.value - availableWidth) / 2);
  const maxY = Math.max(0, (poster.offsetHeight * zoomLevel.value - availableHeight) / 2);

  return {
    x: Math.min(maxX, Math.max(-maxX, x)),
    y: Math.min(maxY, Math.max(-maxY, y)),
  };
}

function startPan(event: PointerEvent) {
  if (zoomLevel.value <= minZoom) return;
  event.preventDefault();
  isDragging.value = true;
  dragStart.value = {
    pointerX: event.clientX,
    pointerY: event.clientY,
    panX: panOffset.value.x,
    panY: panOffset.value.y,
  };
  (event.currentTarget as HTMLDivElement).setPointerCapture(event.pointerId);
}

function movePan(event: PointerEvent) {
  if (!isDragging.value) return;
  panOffset.value = constrainPan(
    dragStart.value.panX + event.clientX - dragStart.value.pointerX,
    dragStart.value.panY + event.clientY - dragStart.value.pointerY,
  );
}

function endPan(event: PointerEvent) {
  if (!isDragging.value) return;
  isDragging.value = false;
  const target = event.currentTarget as HTMLDivElement;
  if (target.hasPointerCapture(event.pointerId)) target.releasePointerCapture(event.pointerId);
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
    case '+':
    case '=':
      zoomIn();
      break;
    case '-':
      zoomOut();
      break;
    case '0':
      resetZoom();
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

  const currentUrl = props.infographic.imageUrls[currentIndex.value];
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
    zoomLevel.value = 1;
    resetPan();
  } else {
    document.removeEventListener('keydown', handleKeydown);
    document.body.style.overflow = '';
  }
});
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="fixed inset-0 z-[2000] flex items-center justify-center p-4" @click.self="closeModal">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/25 backdrop-blur-[2px]" @click="closeModal" />

      <!-- Modal window -->
      <div
        class="modal-container relative flex max-h-[90vh] w-full max-w-[1216px] flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white p-px shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] dark:border-[#30363d] dark:bg-[#161b22]"
        :class="{ 'fixed inset-0 max-h-full max-w-full rounded-none': isFullscreen }"
        @click.stop
      >
        <!-- Header bar -->
        <div class="shrink-0 border-b border-[#f3f4f6] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
          <div class="flex items-center justify-between px-5 pb-[15px] pt-[14px]">
            <div class="flex min-w-0 items-center">
              <button
                type="button"
                class="flex h-6 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f9fafb] transition-colors hover:bg-[#f3f4f6] dark:border-[#30363d] dark:bg-[#21262d] dark:hover:bg-[#30363d]"
                title="Kembali ke galeri"
                aria-label="Kembali ke galeri"
                @click="closeModal"
              >
                <svg class="h-3.5 w-3.5 text-[#303841] dark:text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 class="ml-3 truncate text-lg font-bold leading-7 tracking-[-0.45px] text-[#303841] dark:text-slate-100">
                {{ infographic?.title }}
              </h2>
            </div>
            <div class="flex shrink-0 items-center">
              <button
                type="button"
                class="rounded-md p-1.5 text-[#4b5563] transition-colors hover:bg-[#f3f4f6] hover:text-[#303841] dark:text-slate-400 dark:hover:bg-[#21262d] dark:hover:text-slate-200"
                :title="isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'"
                @click="toggleFullscreen"
              >
                <svg v-if="!isFullscreen" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                </svg>
              </button>
              <button
                type="button"
                class="ml-[18px] rounded-md p-1.5 pr-1.5 text-[#4b5563] transition-colors hover:bg-[#f3f4f6] hover:text-[#303841] dark:text-slate-400 dark:hover:bg-[#21262d] dark:hover:text-slate-200"
                title="Unduh gambar ini"
                @click="handleDownload"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
              <button
                type="button"
                class="ml-[18px] rounded-md p-1.5 text-[#4b5563] transition-colors hover:bg-[#f3f4f6] hover:text-[#303841] dark:text-slate-400 dark:hover:bg-[#21262d] dark:hover:text-slate-200"
                title="Tutup (Esc)"
                @click="closeModal"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Two-column body -->
        <div class="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12 md:overflow-hidden">
          <!-- Left: carousel viewer -->
          <div class="flex min-h-0 flex-col justify-between border-b border-[#f3f4f6] bg-[#f4f7f9] dark:border-[#30363d] dark:bg-[#1c2333] md:col-span-7 md:border-b-0 md:border-r">
            <div ref="viewerRef" class="relative flex min-h-[320px] flex-1 items-center justify-center overflow-auto px-5 py-[62px]">
              <div class="absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg border border-[#e5e7eb] bg-white/95 p-1 shadow-md backdrop-blur dark:border-[#30363d] dark:bg-[#21262d]/95">
                <button
                  type="button"
                  class="rounded-md px-2 py-1 text-sm font-semibold text-[#303841] hover:bg-[#f3f4f6] disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-200 dark:hover:bg-[#30363d]"
                  aria-label="Perkecil gambar"
                  title="Perkecil (-)"
                  :disabled="zoomLevel <= minZoom"
                  @click="zoomOut"
                >
                  −
                </button>
                <button
                  type="button"
                  class="min-w-12 rounded-md px-1 py-1 text-xs font-medium text-[#4b5563] hover:bg-[#f3f4f6] dark:text-slate-300 dark:hover:bg-[#30363d]"
                  aria-label="Atur ulang zoom"
                  title="Atur ulang zoom (0)"
                  @click="resetZoom"
                >
                  {{ Math.round(zoomLevel * 100) }}%
                </button>
                <button
                  type="button"
                  class="rounded-md px-2 py-1 text-sm font-semibold text-[#303841] hover:bg-[#f3f4f6] disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-200 dark:hover:bg-[#30363d]"
                  aria-label="Perbesar gambar"
                  title="Perbesar (+)"
                  :disabled="zoomLevel >= maxZoom"
                  @click="zoomIn"
                >
                  +
                </button>
                <span v-if="zoomLevel > minZoom" class="hidden px-2 text-[11px] font-medium text-[#6b7280] sm:inline dark:text-slate-400">
                  Seret gambar untuk menggeser
                </span>
              </div>

              <!-- Poster -->
              <div
                ref="posterRef"
                class="w-full max-w-[440px] rounded-lg border border-[#e5e7eb]/80 bg-white p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:border-[#30363d] dark:bg-[#161b22]"
                :class="zoomLevel > minZoom ? (isDragging ? 'cursor-grabbing transition-none' : 'cursor-grab transition-transform duration-200') : ''"
                :style="{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoomLevel})`, touchAction: zoomLevel > minZoom ? 'none' : 'auto' }"
                @pointerdown="startPan"
                @pointermove="movePan"
                @pointerup="endPan"
                @pointercancel="endPan"
              >
                <img
                  v-if="infographic"
                  :src="infographic.imageUrls[currentIndex]"
                  :alt="`${infographic.title} - Halaman ${currentIndex + 1} dari ${infographic.imageUrls.length}`"
                  class="max-h-[55vh] w-full select-none rounded-[7px] object-contain md:max-h-[480px]"
                  draggable="false"
                />
              </div>

              <!-- Prev / next -->
              <button
                v-if="infographic && infographic.imageUrls.length > 1"
                type="button"
                class="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#303841] shadow-lg transition-colors hover:bg-white dark:bg-[#21262d]/95 dark:text-slate-200 dark:hover:bg-[#30363d]"
                aria-label="Gambar sebelumnya"
                @click="goToPrevious"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                v-if="infographic && infographic.imageUrls.length > 1"
                type="button"
                class="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#303841] shadow-lg transition-colors hover:bg-white dark:bg-[#21262d]/95 dark:text-slate-200 dark:hover:bg-[#30363d]"
                aria-label="Gambar selanjutnya"
                @click="goToNext"
              >
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              <!-- Floating page counter -->
              <div
                v-if="infographic && infographic.imageUrls.length > 1"
                class="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-[#e5e7eb] bg-white/95 px-[13px] py-[5px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] backdrop-blur-[4px] dark:border-[#30363d] dark:bg-[#21262d]/95"
              >
                <span class="text-xs font-medium leading-4 text-[#303841] dark:text-slate-200">
                  {{ currentIndex + 1 }} / {{ infographic.imageUrls.length }}
                </span>
              </div>
            </div>

            <!-- Thumbnails -->
            <div
              v-if="infographic && infographic.imageUrls.length > 1"
              class="flex shrink-0 items-center justify-center gap-3 border-t border-[#e5e7eb]/70 bg-white/80 px-4 pb-3 pt-[13px] dark:border-[#30363d]/70 dark:bg-[#161b22]/80"
            >
              <button
                v-for="(url, index) in infographic.imageUrls"
                :key="index"
                type="button"
                :aria-label="`Halaman ${index + 1}`"
                :aria-current="index === currentIndex"
                class="overflow-hidden rounded-md transition-opacity"
                :class="index === currentIndex
                  ? 'bg-white p-[2px] shadow-[0_0_0_1px_#fff,0_0_0_3px_#ff5722,0_1px_2px_rgba(0,0,0,0.05)] dark:bg-[#21262d]'
                  : 'border border-[#d1d5db] bg-white p-[3px] opacity-70 hover:opacity-100 dark:border-[#30363d] dark:bg-[#21262d]'"
                @click="goToIndex(index)"
              >
                <img
                  :src="url"
                  :alt="`Pratinjau halaman ${index + 1}`"
                  class="h-10 w-14 rounded-[4px] object-cover"
                  loading="lazy"
                />
              </button>
            </div>
          </div>

          <!-- Right: description, tags, metadata -->
          <aside
            v-if="infographic"
            class="flex min-h-0 flex-col gap-10 overflow-y-auto bg-white p-7 dark:bg-[#161b22] md:col-span-5"
          >
            <div class="flex flex-col gap-6">
              <!-- Deskripsi -->
              <div class="flex flex-col gap-[9px]">
                <h3 class="text-base font-bold leading-6 tracking-[-0.4px] text-[#303841] dark:text-slate-100">
                  Deskripsi
                </h3>
                <p class="whitespace-pre-line text-sm leading-[22.75px] text-[#4b5563] dark:text-slate-400">
                  {{ infographic.description }}
                </p>
              </div>

              <!-- Tags -->
              <div v-if="infographic.tags.length > 0" class="flex flex-col gap-2.5">
                <h4 class="text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-[#303841] dark:text-slate-200">
                  Tag
                </h4>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tag in infographic.tags"
                    :key="tag"
                    class="rounded-md bg-[#e6f5f5] px-3 pb-[4.5px] pt-[3.5px] text-xs font-medium leading-4 text-[#4e9090] dark:bg-[#4e9090]/20 dark:text-[#7fc4c4]"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Metadata -->
              <div class="flex flex-col gap-3 border-t border-[#f3f4f6] pt-[9px] dark:border-[#30363d]">
                <div class="flex items-center justify-between py-1">
                  <span class="text-sm leading-5 text-[#6b7280] dark:text-slate-400">Dipublikasikan</span>
                  <span class="text-sm font-medium leading-5 text-[#303841] dark:text-slate-200">{{ formatDate(infographic.createdAt) }}</span>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="text-sm leading-5 text-[#6b7280] dark:text-slate-400">Diperbarui</span>
                  <span class="text-sm font-medium leading-5 text-[#303841] dark:text-slate-200">{{ formatDate(infographic.updatedAt) }}</span>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="text-sm leading-5 text-[#6b7280] dark:text-slate-400">Jumlah Gambar</span>
                  <span class="text-sm font-medium leading-5 text-[#303841] dark:text-slate-200">{{ infographic.imageUrls.length }} halaman</span>
                </div>
                <div class="flex items-center justify-between py-1">
                  <span class="text-sm leading-5 text-[#6b7280] dark:text-slate-400">Dilihat</span>
                  <span class="flex items-center text-sm font-medium leading-5 text-[#303841] dark:text-slate-200">
                    <svg class="mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {{ formatViewCount(infographic.viewCount) }}
                  </span>
                </div>
              </div>
            </div>
          </aside>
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
.modal-fade-enter-from .modal-container,
.modal-fade-leave-to .modal-container {
  transform: scale(0.97);
}
.modal-container {
  transition: transform 0.2s ease-out;
}
</style>
