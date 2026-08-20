<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = computed(() => {
  return typeof route.meta.title === 'string'
    ? route.meta.title
    : 'Halaman'
})
</script>

<template>
  <section
    class="min-h-[calc(100vh-4rem)] py-16"
    :style="{ backgroundColor: 'var(--bg)' }"
  >
    <div class="mx-auto max-w-3xl px-4 text-center sm:px-6">
      <div
        class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6v6l4 2"
          />
          <circle
            cx="12"
            cy="12"
            r="9"
          />
        </svg>
      </div>

      <h1
        class="text-2xl font-bold md:text-3xl"
        style="color: var(--text)"
      >
        {{ pageTitle }}
      </h1>

      <p
        class="mx-auto mt-3 max-w-lg text-sm leading-relaxed"
        style="color: var(--text-secondary)"
      >
        Halaman {{ pageTitle }} menyusul yaa...
      </p>

      <RouterLink
        to="/"
        class="mt-6 inline-flex items-center rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
      >
        Kembali ke Beranda
      </RouterLink>
    </div>
  </section>
</template>