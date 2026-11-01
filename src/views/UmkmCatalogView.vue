<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import AppBreadcrumb from '@/components/layout/AppBreadcrumb.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import LoadingState from '@/components/common/LoadingState.vue'
import ErrorState from '@/components/common/ErrorState.vue'
import UmkmProductCard from '@/components/dashboard/UmkmProductCard.vue'
import UmkmStoreCard from '@/components/dashboard/UmkmStoreCard.vue'
import { getUmkmProducts, getUmkmStores } from '@/api/umkmCatalog.api'
import type { UmkmProduct, UmkmStore, UmkmPagination } from '@/types'

type TabId = 'products' | 'stores'

const breadcrumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Katalog Produk UMKM' },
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
const productPerPage = ref(20)
const productKabupaten = ref('')
const productKecamatan = ref('')
const productCategory = ref('')
const productUmkmStatus = ref('all')

// Filters - Stores
const storeSearch = ref('')
const storeMarketplace = ref('semua')
const storeSort = ref('rating_desc')
const storePage = ref(1)
const storePerPage = ref(20)
const storeKabupaten = ref('')
const storeKecamatan = ref('')
const storeCategory = ref('')
const storeUmkmStatus = ref('all')

// Computed: Check if filters are active
const hasProductFilters = computed(() =>
  productSearch.value ||
  productMarketplace.value !== 'semua' ||
  productSort.value !== 'rating_desc' ||
  productKabupaten.value ||
  productKecamatan.value ||
  productCategory.value ||
  productUmkmStatus.value !== 'all'
)

const hasStoreFilters = computed(() =>
  storeSearch.value ||
  storeMarketplace.value !== 'semua' ||
  storeSort.value !== 'rating_desc' ||
  storeKabupaten.value ||
  storeKecamatan.value ||
  storeCategory.value ||
  storeUmkmStatus.value !== 'all'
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

const umkmStatusOptions = [
  { value: 'all', label: 'Semua Status' },
  { value: 'verified', label: 'Terverifikasi' },
  { value: 'candidate', label: 'Kandidat' },
  { value: 'rejected', label: 'Ditolak' },
]

const perPageOptions = [20, 50, 100]

// Dynamic options from data
const kabupatenOptions = computed(() => {
  const kabupatens = new Set<string>()
  productsData.value.forEach(p => p.kabupaten && kabupatens.add(p.kabupaten!))
  storesData.value.forEach(s => s.kabupaten && kabupatens.add(s.kabupaten!))
  return Array.from(kabupatens).sort().map(k => ({ value: k, label: k }))
})

const kecamatanOptions = computed(() => {
  const kecamatans = new Set<string>()
  const source = activeTab.value === 'products' ? productsData.value : storesData.value
  source.forEach(item => {
    if (item.kecamatan && (!productKabupaten.value || item.kabupaten === productKabupaten.value || item.kabupaten === storeKabupaten.value)) {
      kecamatans.add(item.kecamatan!)
    }
  })
  return Array.from(kecamatans).sort().map(k => ({ value: k, label: k }))
})

const categoryOptions = computed(() => {
  const categories = new Set<string>()
  productsData.value.forEach(p => p.business_category && categories.add(p.business_category!))
  storesData.value.forEach(s => s.business_category && categories.add(s.business_category!))
  return Array.from(categories).sort().map(c => ({ value: c, label: c }))
})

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
    if (productKabupaten.value) {
      params.kabupaten = productKabupaten.value
    }
    if (productKecamatan.value) {
      params.kecamatan = productKecamatan.value
    }
    if (productCategory.value) {
      params.business_category = productCategory.value
    }
    if (productUmkmStatus.value !== 'all') {
      params.umkm_status = productUmkmStatus.value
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
    if (storeKabupaten.value) {
      params.kabupaten = storeKabupaten.value
    }
    if (storeKecamatan.value) {
      params.kecamatan = storeKecamatan.value
    }
    if (storeCategory.value) {
      params.business_category = storeCategory.value
    }
    if (storeUmkmStatus.value !== 'all') {
      params.umkm_status = storeUmkmStatus.value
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
  productKabupaten.value = ''
  productKecamatan.value = ''
  productCategory.value = ''
  productUmkmStatus.value = 'all'
  productPage.value = 1
}

function resetStoreFilters() {
  storeSearch.value = ''
  storeMarketplace.value = 'semua'
  storeSort.value = 'rating_desc'
  storeKabupaten.value = ''
  storeKecamatan.value = ''
  storeCategory.value = ''
  storeUmkmStatus.value = 'all'
  storePage.value = 1
}

// Watch filters - Products
watch([productSearch, productMarketplace, productSort, productKabupaten, productKecamatan, productCategory, productUmkmStatus], () => {
  productPage.value = 1
  fetchProducts()
})

watch([productPage, productPerPage], () => {
  fetchProducts()
})

// Watch filters - Stores
watch([storeSearch, storeMarketplace, storeSort, storeKabupaten, storeKecamatan, storeCategory, storeUmkmStatus], () => {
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

// Watch kabupaten change to reset kecamatan
watch([productKabupaten, storeKabupaten], () => {
  productKecamatan.value = ''
  storeKecamatan.value = ''
})

// Initial fetch
fetchProducts()
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
    <AppBreadcrumb :items="breadcrumbs" />

    <div class="mb-6">
      <h1 class="text-2xl md:text-3xl font-bold mb-2" :style="{ color: 'var(--text)' }">
        Katalog Produk UMKM
      </h1>
      <p class="text-sm" :style="{ color: 'var(--text-secondary)' }">
        Jelajahi produk dan toko UMKM dari berbagai marketplace.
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
        <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <div class="col-span-2 lg:col-span-2">
            <BaseInput
              v-model="productSearch"
              placeholder="Cari produk atau toko..."
              :icon="true"
            />
          </div>
          <BaseSelect
            v-model="productMarketplace"
            :options="marketplaceOptions"
            label="Marketplace"
          />
          <BaseSelect
            v-model="productSort"
            :options="sortOptions"
            label="Urutkan"
          />
          <BaseSelect
            v-model="productKabupaten"
            :options="kabupatenOptions"
            label="Kabupaten"
            placeholder="Semua Kabupaten"
          />
          <BaseSelect
            v-model="productKecamatan"
            :options="kecamatanOptions"
            label="Kecamatan"
            placeholder="Semua Kecamatan"
            :disabled="!productKabupaten"
          />
          <BaseSelect
            v-model="productCategory"
            :options="categoryOptions"
            label="Kategori Usaha"
            placeholder="Semua Kategori"
          />
          <BaseSelect
            v-model="productUmkmStatus"
            :options="umkmStatusOptions"
            label="Status UMKM"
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
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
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
          :per-page-options="perPageOptions"
          @update:current-page="productPage = $event"
          @update:per-page="productPerPage = $event"
        />
      </template>
    </div>

    <!-- Stores Tab -->
    <div v-show="activeTab === 'stores'">
      <!-- Filters -->
      <div class="mb-6 space-y-3">
        <div class="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <div class="col-span-2 lg:col-span-2">
            <BaseInput
              v-model="storeSearch"
              placeholder="Cari nama toko..."
              :icon="true"
            />
          </div>
          <BaseSelect
            v-model="storeMarketplace"
            :options="marketplaceOptions"
            label="Marketplace"
          />
          <BaseSelect
            v-model="storeSort"
            :options="sortOptions"
            label="Urutkan"
          />
          <BaseSelect
            v-model="storeKabupaten"
            :options="kabupatenOptions"
            label="Kabupaten"
            placeholder="Semua Kabupaten"
          />
          <BaseSelect
            v-model="storeKecamatan"
            :options="kecamatanOptions"
            label="Kecamatan"
            placeholder="Semua Kecamatan"
            :disabled="!storeKabupaten"
          />
          <BaseSelect
            v-model="storeCategory"
            :options="categoryOptions"
            label="Kategori Usaha"
            placeholder="Semua Kategori"
          />
          <BaseSelect
            v-model="storeUmkmStatus"
            :options="umkmStatusOptions"
            label="Status UMKM"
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
          :per-page-options="perPageOptions"
          @update:current-page="storePage = $event"
          @update:per-page="storePerPage = $event"
        />
      </template>
    </div>
  </div>
</template>
