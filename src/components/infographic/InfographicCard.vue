<script setup lang="ts">
import { ref } from 'vue';
import type { ApiInfographic } from '@/api/infographic.api';
import { getMainImage, formatDate, formatViewCount } from '@/api/infographic.api';

const props = defineProps<{
  infographic: ApiInfographic;
}>();

const emit = defineEmits<{
  (e: 'click', infographic: ApiInfographic): void;
  (e: 'download', infographic: ApiInfographic): void;
}>();

const imageError = ref(false);
const mainImage = getMainImage(props.infographic);
</script>

<template>
  <article
    class="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-px shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:border-[#30363d] dark:bg-[#161b22]"
    @click="emit('click', infographic)"
  >
    <!-- Thumbnail -->
    <div class="relative aspect-[13/10] w-full overflow-hidden bg-[#f3f4f6] dark:bg-[#21262d]">
      <img
        v-if="!imageError"
        :src="mainImage"
        :alt="infographic.title"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
        @error="imageError = true"
      />
      <div v-else class="flex h-full w-full items-center justify-center text-[#adb5bd]">
        <svg class="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
      </div>
      <!-- Page counter pill -->
      <div
        v-if="infographic.image_urls.length > 1"
        class="absolute right-[11px] top-3 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 shadow-[0_1px_3px_rgba(0,0,0,0.1)] backdrop-blur-[4px]"
      >
        <svg class="h-3.5 w-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m-1.5 0h1.5m-18 0v-1.5m0 0A2.25 2.25 0 016 0h2.25m0 0h10.5A2.25 2.25 0 0121 2.25V3m-1.5 0v11.25A2.25 2.25 0 0018 16.5h-2.25m0 0H6m9.75-13.5v16.5" />
        </svg>
        <span class="text-xs font-medium leading-4 text-white">{{ infographic.image_urls.length }}</span>
      </div>
    </div>

    <!-- Content -->
    <div class="flex flex-1 flex-col justify-between p-5">
      <div class="flex flex-col gap-2 pb-5">
        <h3 class="line-clamp-2 text-base font-bold leading-[22px] text-[#303841] dark:text-slate-100">
          {{ infographic.title }}
        </h3>
        <p class="line-clamp-3 text-xs leading-[19.5px] text-[#4b5563] dark:text-slate-400">
          {{ infographic.description }}
        </p>
        <div v-if="infographic.tags.length > 0" class="flex flex-wrap gap-1.5">
          <span
            v-for="tag in infographic.tags"
            :key="tag"
            class="rounded-md bg-[#f3f4f6] px-2.5 py-1 text-[11px] font-medium leading-[16.5px] text-[#374151] dark:bg-[#21262d] dark:text-slate-300"
          >
            {{ tag }}
          </span>
        </div>
      </div>

      <!-- Footer: meta + actions -->
      <div class="flex items-center justify-between border-t border-[#f3f4f6] pt-[13px] dark:border-[#30363d]">
        <div class="flex items-center gap-3">
          <span class="text-xs leading-4 text-[#6b7280] dark:text-slate-500">
            {{ formatDate(infographic.created_at) }}
          </span>
          <span class="flex items-center gap-1 text-xs leading-4 text-[#6b7280] dark:text-slate-500">
            <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {{ formatViewCount(infographic.view_count) }}
          </span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="rounded p-1.5 text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#303841] dark:text-slate-400 dark:hover:bg-[#21262d] dark:hover:text-slate-200"
            title="Lihat detail"
            @click.stop="emit('click', infographic)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          <button
            type="button"
            class="rounded p-1.5 text-[#6b7280] transition-colors hover:bg-[#f3f4f6] hover:text-[#303841] dark:text-slate-400 dark:hover:bg-[#21262d] dark:hover:text-slate-200"
            title="Unduh infografis"
            @click.stop="emit('download', infographic)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
