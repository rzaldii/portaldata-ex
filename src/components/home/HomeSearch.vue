<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const searchQuery = ref('')
const isFocused = ref(false)
const searchContainer = ref<HTMLElement | null>(null)
const router = useRouter()

function clearSearch() {
  searchQuery.value = ''
  isFocused.value = false
}

function submitSearch() {
  const query = searchQuery.value.trim()
  isFocused.value = false
  void router.push({ path: '/dataset', query: query ? { q: query } : {} })
}

function handleClickOutside(event: MouseEvent) {
  if (
    searchContainer.value &&
    !searchContainer.value.contains(event.target as Node)
  ) {
    isFocused.value = false
  }
}

function handleEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    isFocused.value = false
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('mousedown', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <div
    ref="searchContainer"
    class="relative z-40"
  >
    <div
      class="relative flex h-[54px] items-center overflow-hidden rounded-[12px] border border-[#aec9c8] bg-white transition-colors duration-200"
      :class="isFocused
        ? 'ring-2 ring-[#4e9090]/20 border-[#4e9090]'
        : 'hover:border-[#4e9090]'"
    >
      <!-- Search Icon -->
      <div class="absolute left-[16px] flex items-center justify-center text-[#4e9090]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-[17px] w-[17px]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
          />
        </svg>
      </div>

      <input
        v-model="searchQuery"
        type="text"
        autocomplete="off"
        aria-label="Cari dataset Kabupaten Malang"
        placeholder="Cari dataset Kabupaten Malang..."
        class="h-full w-full bg-transparent pl-[44px] pr-[112px] text-sm text-[#2d3340] outline-none placeholder:text-[#53696c]"
        @focus="isFocused = true"
        @keydown.enter.prevent="submitSearch"
      >

      <button
        type="button"
        class="absolute right-[6px] top-[5px] h-11 w-[86px] rounded-[8px] bg-[#ff5722] text-sm font-semibold text-white transition-colors hover:bg-[#f24d19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10242a]"
        @click="submitSearch"
      >
        Cari
      </button>

      <!-- Clear Search -->
      <button
        v-if="searchQuery"
        type="button"
        class="absolute right-[98px] flex h-7 w-7 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
        aria-label="Hapus pencarian"
        @click="clearSearch"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18 18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  </div>
</template>
