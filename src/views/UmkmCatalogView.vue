<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import PageContainer from '@/components/layout/PageContainer.vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import UmkmProductCard from '@/components/dashboard/UmkmProductCard.vue'
import UmkmStoreCard from '@/components/dashboard/UmkmStoreCard.vue'
import UmkmCatalogInsights from '@/components/dashboard/UmkmCatalogInsights.vue'
import { getUmkmProducts, getUmkmStores } from '@/api/umkmCatalog.api'
import type { UmkmProduct, UmkmStore, UmkmPagination } from '@/types'

type TabId = 'products' | 'stores'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Katalog Produk UMKM Kabupaten Malang' },
]

// Tabs
const activeTab = ref<TabId>('products')

// Products State
const productsData = ref<UmkmProduct[]>([])
const productsMeta = ref<UmkmPagination | null>(null)
const productsLoading = ref(false)
const productsError = ref<string | null>(null)

// Stores State
const storesData = ref<UmkmStore[]>([])
const storesMeta = ref<UmkmPagination | null>(null)
const storesLoading = ref(false)
const storesError = ref<string | null>(null)

// Filters - Products
const productSearch = ref('')
const productMarketplace = ref('semua')
const productSort = ref('rating_desc')
const productPage = ref(1)
const productPerPage = ref(10)

// Filters - Stores
const storeSearch = ref('')
const storeMarketplace = ref('semua')
const storeSort = ref('rating_desc')
const storePage = ref(1)
const storePerPage = ref(8)

// Computed: Check if filters are active
const hasProductFilters = computed(() =>
  productSearch.value || productMarketplace.value !== 'semua' || productSort.value !== 'rating_desc'
)

const hasStoreFilters = computed(() =>
  storeSearch.value || storeMarketplace.value !== 'semua' || storeSort.value !== 'rating_desc'
)

// Options
const marketplaceOptions = [
  { value: 'semua', label: 'Semua Marketplace' },
  { value: 'tokopedia', label: 'Tokopedia' },
  { value: 'shopee', label: 'Shopee' },
]

const sortOptions = [
  { value: 'rating_desc', label: 'Rating Tertinggi' },
  { value: 'rating_asc', label: 'Rating Terendah' },
  { value: 'sold_desc', label: 'Terjual Tertinggi' },
  { value: 'sold_asc', label: 'Terjual Terendah' },
]

const perPageProductOptions = [10, 20, 50, 100]
const perPageStoreOptions = [8, 20, 40, 100]

// Fetch Products
async function fetchProducts() {
  productsLoading.value = true
  productsError.value = null

  try {
    const params: Record<string, any> = {
      page: productPage.value,
      perPage: productPerPage.value,
      sort: productSort.value,
    }

    if (productSearch.value.trim()) {
      params.search = productSearch.value.trim()
    }

    if (productMarketplace.value !== 'semua') {
      params.marketplace = productMarketplace.value
    }

    const response = await getUmkmProducts(params)
    productsData.value = response.data
    productsMeta.value = response.meta
  } catch (error: any) {
    productsError.value = error.response?.data?.message || 'Gagal memuat data produk'
    console.error('Fetch products error:', error)
  } finally {
    productsLoading.value = false
  }
}

// Fetch Stores
async function fetchStores() {
  storesLoading.value = true
  storesError.value = null

  try {
    const params: Record<string, any> = {
      page: storePage.value,
      perPage: storePerPage.value,
      sort: storeSort.value,
    }

    if (storeSearch.value.trim()) {
      params.search = storeSearch.value.trim()
    }

    if (storeMarketplace.value !== 'semua') {
      params.marketplace = storeMarketplace.value
    }

    const response = await getUmkmStores(params)
    storesData.value = response.data
    storesMeta.value = response.meta
  } catch (error: any) {
    storesError.value = error.response?.data?.message || 'Gagal memuat data toko'
    console.error('Fetch stores error:', error)
  } finally {
    storesLoading.value = false
  }
}

// Reset Filters
function resetProductFilters() {
  productSearch.value = ''
  productMarketplace.value = 'semua'
  productSort.value = 'rating_desc'
  productPage.value = 1
}

function resetStoreFilters() {
  storeSearch.value = ''
  storeMarketplace.value = 'semua'
  storeSort.value = 'rating_desc'
  storePage.value = 1
}

// Watch filters - Products
watch([productSearch, productMarketplace, productSort], () => {
  productPage.value = 1
  fetchProducts()
})

watch([productPage, productPerPage], () => {
  fetchProducts()
})

// Watch filters - Stores
watch([storeSearch, storeMarketplace, storeSort], () => {
  storePage.value = 1
  fetchStores()
})

watch([storePage, storePerPage], () => {
  fetchStores()
})

// Watch tab change
watch(activeTab, (newTab) => {
  if (newTab === 'products' && productsData.value.length === 0) {
    fetchProducts()
  } else if (newTab === 'stores' && storesData.value.length === 0) {
    fetchStores()
  }
})

// Initial fetch
fetchProducts()
</script>

<template>
  <PageContainer>
    <AppBreadcrumb :items="breadcrumbs" />
    <div class="mb-8">
      <h1 class="font-display text-[30px] leading-9 tracking-[-0.75px] text-[#171717] dark:text-slate-100 mb-2">
        Katalog Produk UMKM Kabupaten Malang
      </h1>
      <p class="text-sm text-[#6b6b65]">
        Jelajahi produk dan toko UMKM Kabupaten Malang dari berbagai marketplace.
      </p>
    </div>

    <!-- Tabs -->
    <div class="mb-6 flex gap-0 overflow-x-auto" :style="{ borderBottom: '1px solid var(--border)' }">
      <button
        @click="activeTab = 'products'"
        class="px-4 md:px-5 py-3 text-sm font-medium transition-colors relative shrink-0"
        :class="activeTab === 'products' ? 'text-primary-700' : 'hover:text-primary-700 cursor-pointer'"
        :style="{ color: activeTab !== 'products' ? 'var(--text-muted)' : undefined }"
      >
        Produk
        <span
          v-if="activeTab === 'products'"
          class="absolute bottom-0 left-2 right-2 h-0.5 bg-primary-700 rounded-full"
        />
      </button>
      <button
        @click="activeTab = 'stores'"
        class="px-4 md:px-5 py-3 text-sm font-medium transition-colors relative shrink-0"
        :class="activeTab === 'stores' ? 'text-primary-700' : 'hover:text-primary-700 cursor-pointer'"
        :style="{ color: activeTab !== 'stores' ? 'var(--text-muted)' : undefined }"
      >
        Toko
        <span
          v-if="activeTab === 'stores'"
          class="absolute bottom-0 left-2 right-2 h-0.5 bg-primary-700 rounded-full"
        />
      </button>
    </div>

    <!-- Products Tab -->
    <div v-show="activeTab === 'products'">
      <!-- Filters -->
      <div class="mb-6 space-y-3">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="col-span-2">
            <BaseInput
              v-model="productSearch"
              placeholder="Cari produk atau toko..."
              :icon="true"
            />
          </div>
          <BaseSelect
            v-model="productMarketplace"
            :options="marketplaceOptions"
          />
          <BaseSelect
            v-model="productSort"
            :options="sortOptions"
          />
        </div>
        <div v-if="hasProductFilters" class="flex justify-end">
          <BaseButton variant="ghost" size="sm" @click="resetProductFilters">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset Filter
          </BaseButton>
        </div>
      </div>

      <!-- Loading -->
      <LoadingState v-if="productsLoading" />

      <!-- Error -->
      <ErrorState v-else-if="productsError" :message="productsError" />

      <!-- Empty State -->
      <div
        v-else-if="productsData.length === 0"
        class="text-center py-16"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-16 h-16 mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          :style="{ color: 'var(--text-muted)' }"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <h3 class="text-lg font-semibold mb-2" :style="{ color: 'var(--text)' }">
          Produk tidak ditemukan
        </h3>
        <p class="text-sm" :style="{ color: 'var(--text-muted)' }">
          Coba ubah filter atau kata kunci pencarian Anda
        </p>
      </div>

      <!-- Products Grid -->
      <template v-else>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-6">
          <UmkmProductCard
            v-for="product in productsData"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Pagination -->
        <BasePagination
          v-if="productsMeta"
          :current-page="productPage"
          :total-items="productsMeta.total"
          :per-page="productPerPage"
          :per-page-options="perPageProductOptions"
          @update:current-page="productPage = $event"
          @update:per-page="productPerPage = $event"
        />
      </template>

      <UmkmCatalogInsights
        v-if="productsMeta && !productsError"
        :search="productSearch"
        :marketplace="productMarketplace"
      />
    </div>

    <!-- Stores Tab -->
    <div v-show="activeTab === 'stores'">
      <!-- Filters -->
      <div class="mb-6 space-y-3">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div class="col-span-2">
            <BaseInput
              v-model="storeSearch"
              placeholder="Cari nama toko..."
              :icon="true"
            />
          </div>
          <BaseSelect
            v-model="storeMarketplace"
            :options="marketplaceOptions"
          />
          <BaseSelect
            v-model="storeSort"
            :options="sortOptions"
          />
        </div>
        <div v-if="hasStoreFilters" class="flex justify-end">
          <BaseButton variant="ghost" size="sm" @click="resetStoreFilters">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset Filter
          </BaseButton>
        </div>
      </div>

      <!-- Loading -->
      <LoadingState v-if="storesLoading" />

      <!-- Error -->
      <ErrorState v-else-if="storesError" :message="storesError" />

      <!-- Empty State -->
      <div
        v-else-if="storesData.length === 0"
        class="text-center py-16"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-16 h-16 mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          :style="{ color: 'var(--text-muted)' }"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <h3 class="text-lg font-semibold mb-2" :style="{ color: 'var(--text)' }">
          Toko tidak ditemukan
        </h3>
        <p class="text-sm" :style="{ color: 'var(--text-muted)' }">
          Coba ubah filter atau kata kunci pencarian Anda
        </p>
      </div>

      <!-- Stores Grid -->
      <template v-else>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          <UmkmStoreCard
            v-for="store in storesData"
            :key="store.id"
            :store="store"
          />
        </div>

        <!-- Pagination -->
        <BasePagination
          v-if="storesMeta"
          :current-page="storePage"
          :total-items="storesMeta.total"
          :per-page="storePerPage"
          :per-page-options="perPageStoreOptions"
          @update:current-page="storePage = $event"
          @update:per-page="storePerPage = $event"
        />
      </template>
    </div>
  </PageContainer>
</template>
