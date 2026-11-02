<script setup lang="ts">
import type { ApiInfographic } from '@/api/infographic.api';
import BaseCard from '@/components/base/BaseCard.vue';
import { getMainImage } from '@/api/infographic.api';

const props = defineProps<{
  infographic: ApiInfographic;
}>();

const emit = defineEmits<{
  (e: 'click', infographic: ApiInfographic): void;
  (e: 'download', infographic: ApiInfographic): void;
}>();

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = '/images/placeholder-infographic.svg';
  img.alt = 'Gambar tidak tersedia';
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatViewCount(count: number): string {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
  return count.toString();
}

const mainImage = getMainImage(props.infographic);
</script>

<template>
  <BaseCard
    hoverable
    :padding="false"
    class="flex flex-col overflow-hidden group h-full cursor-pointer"
    @click="emit('click', infographic)"
  >
    <!-- Image Preview -->
    <div class="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        :src="mainImage"
        :alt="infographic.title"
        class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        @error="handleImageError"
        loading="lazy"
      />
      <!-- Image count badge if multiple images -->
      <div v-if="infographic.image_urls.length > 1" class="absolute top-3 right-3">
        <span
          class="px-2 py-1 text-xs font-medium text-white rounded-full shadow-sm bg-black/60 backdrop-blur-sm"
        >
          <svg class="w-3 h-3 inline-block align-middle mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-1.5 0h1.5m-18 0v-1.5m0 0A2.25 2.25 0 016 0h2.25m0 0h10.5A2.25 2.25 0 0121 2.25V3m-1.5 0v11.25A2.25 2.25 0 0018 16.5h-2.25m0 0H6m9.75-13.5v16.5" />
          </svg>
          {{ infographic.image_urls.length }}
        </span>
      </div>
      <!-- Category Badge -->
      <div class="absolute top-3 left-3">
        <span
          class="px-2.5 py-1 text-xs font-medium text-white rounded-full shadow-sm"
          :style="{ backgroundColor: 'var(--primary)' }"
        >
          {{ infographic.category }}
        </span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4 flex flex-col flex-grow">
      <h3
        class="font-semibold text-slate-900 dark:text-slate-100 text-base line-clamp-2 mb-2 group-hover:text-primary-600 transition-colors"
      >
        {{ infographic.title }}
      </h3>

      <p
        class="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 flex-grow mb-3"
      >
        {{ infographic.description }}
      </p>

      <!-- Tags -->
      <div v-if="infographic.tags.length > 0" class="flex flex-wrap gap-1.5 mb-3">
        <span
          v-for="tag in infographic.tags"
          :key="tag"
          class="px-2 py-0.5 text-xs rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
        >
          {{ tag }}
        </span>
      </div>

      <!-- Actions -->
      <div class="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-500 dark:text-slate-500">
            {{ formatDate(infographic.created_at) }}
          </span>
          <span class="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {{ formatViewCount(infographic.view_count) }}
          </span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            title="Lihat detail & carousel"
            @click.stop="emit('click', infographic)"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            type="button"
            class="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
            title="Unduh infografis"
            @click.stop="emit('download', infographic)"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </BaseCard>
</template>