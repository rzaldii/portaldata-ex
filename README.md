# 🌐 PortalData Kabupaten Malang — Frontend (Vue 3 + TypeScript + Vite)

Frontend aplikasi **PortalData Kabupaten Malang**, portal data publik berbasis web. Data diambil dari backend BFF (`portaldata-api`) yang menjembatani API Kamasuta (Satu Data Kabupaten Malang) dan basis data PostgreSQL (katalog UMKM). Frontend dibangun dengan Vue 3 Composition API, TypeScript strict, dan Vite.

---

## 📑 Daftar Isi

- [1. Ringkasan](#1-ringkasan)
- [2. Arsitektur & Integrasi Backend BFF](#2-arsitektur--integrasi-backend-bff)
- [3. Tech Stack & Alasan Penggunaan](#3-tech-stack--alasan-penggunaan)
- [4. Struktur Folder & Bedah Setiap File](#4-struktur-folder--bedah-setiap-file)
- [5. Routing & Halaman](#5-routing--halaman)
- [6. Komponen](#6-komponen)
- [7. Layer Data, Adapter & State](#7-layer-data-adapter--state)
- [8. Fitur Utama](#8-fitur-utama)
- [9. Alur Kerja & Mekanisme Frontend](#9-alur-kerja--mekanisme-frontend)
- [10. Tema & Responsivitas](#10-tema--responsivitas)
- [11. Panduan Instalasi & Penggunaan](#11-panduan-instalasi--penggunaan)
- [12. Environment Variables](#12-environment-variables)
- [13. Scripts](#13-scripts)
- [14. Konvensi Kode](#14-konvensi-kode)
- [15. Deployment](#15-deployment)
- [16. Keamanan & Catatan Operasional](#16-keamanan--catatan-operasional)

---

## 1. Ringkasan

PortalData menyediakan akses ke katalog dataset publik Kabupaten Malang: pencarian & filter, detail dataset (tabel dinamis, metadata indikator), halaman Grafik (ECharts), dashboard sebaran UMKM, katalog produk/toko UMKM, infografis (dengan admin CRUD berbasis JWT), dan publikasi. Frontend **tidak** mengakses API Kamasuta langsung; seluruh data melalui backend BFF agar kredensial upstream tidak terekspos. `PRD.md` adalah dokumen awal dan tidak merepresentasikan kondisi sekarang.

---

## 2. Arsitektur & Integrasi Backend BFF

```
Browser (Vue 3)  --HTTP (Axios)-->  Backend BFF (portaldata-api)  --HTTPS-->  API Kamasuta
                                  (NodeCache, auth, transform)                  (upstream)
                                  <--PostgreSQL-->  UMKM catalog
```

- Base URL API: `import.meta.env.VITE_API_BASE_URL` (default `http://localhost:3000/api/v1`).
- `src/api/client.ts`: Axios instance dengan interceptor respons untuk **auto-refresh token admin** pada HTTP 401 (menggunakan `admin_refresh_token` di `localStorage`), lalu mengulang request asli; jika gagal, redirect ke `/admin/login`.
- Modul API terpisah: `dataset.api.ts`, `chart.api.ts`, `umkmCatalog.api.ts`, `infographic.api.ts`, `publication.api.ts`.
- Adapter (`src/adapters/*`) menormalisasi respons backend ke tipe frontend (`dataset.adapter.ts`, `chart.adapter.ts`, `metadata.adapter.ts`).
- Backend menyediakan tabel generik (`columns`/`rows`) dan spec ECharts siap render; frontend tinggal memasang.

---

## 3. Tech Stack & Alasan Penggunaan

| Package | Versi | Alasan Penggunaan |
| :--- | :--- | :--- |
| **Vue 3** | `^3.5.40` | Framework UI reaktif dengan Composition API dan `<script setup>` untuk komponen reusable, performa tinggi, dan DX modern. |
| **TypeScript** | `~6.0.2` | Type safety ketat, deteksi error saat kompilasi, memudahkan refactor dan kontrak data dengan backend. |
| **Vite** | `^8.2.0` | Dev server cepat (HMR), build produksi optimal, dukungan native ESM dan plugin Tailwind v4. |
| **Tailwind CSS v4** | `^4.3.3` | Utility-first CSS dengan plugin `@tailwindcss/vite`, styling konsisten tanpa CSS custom berlebihan. |
| **Vue Router** | `^4.6.4` | Routing SPA dengan lazy loading, query URL untuk filter, dan scroll behavior. |
| **Apache ECharts** | `^6.1.0` | Library chart kaya fitur (line, bar, pie, donut, grouped) dengan interaktivitas dan responsivitas. |
| **vue-echarts** | `^8.0.1` | Wrapper Vue untuk ECharts, integrasi reaktif dengan komponen SFC. |
| **Leaflet** | `^1.9.4` | (Tersedia di dependencies; saat ini tidak digunakan untuk peta UMKM.) |
| **@types/leaflet** | `^1.9.22` | Tipe TypeScript untuk Leaflet (jika dipakai). |
| **Axios** | `^1.20.0` | HTTP client dengan interceptor untuk auto-refresh token admin dan penanganan error terpusat. |
| **xlsx** | `^0.18.5` | Ekspor data tabel ke format Excel di browser. |
| **jspdf** | `^4.2.1` | Pembuatan file PDF di browser (metadata indikator). |
| **jspdf-autotable** | `^5.0.8` | Tabel otomatis di PDF. |
| **@tailwindcss/vite** | `^4.3.3` | Plugin Vite untuk Tailwind CSS v4. |
| **@vitejs/plugin-vue** | `^6.0.8` | Plugin Vite untuk kompilasi SFC Vue. |
| **@vue/tsconfig** | `^0.9.1` | Konfigurasi TS standar untuk Vue. |
| **@types/node** | `^24.13.3` | Tipe Node.js untuk tooling. |
| **vue-tsc** | `^3.3.8` | Typecheck SFC Vue sebelum build. |

---

## 4. Struktur Folder & Bedah Setiap File

### 4.1 Pohon Direktori

```
portaldata-ex/
├── .env.development / .env.production
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
├── BACKEND.md / PRD.md / README.md
├── docs/figma-frontend-update-plan.md
├── public/
└── src/
    ├── main.ts, App.vue, style.css
    ├── api/            # client.ts + endpoint modules
    ├── adapters/       # transformasi respons backend
    ├── assets/         # svg, hero, publication icons
    ├── components/     # base, layout, common, dataset, dashboard, home, publication, infographic, admin
    ├── composables/    # useTheme, useScrollReveal, useCountUp, useDownload, useAuth
    ├── data/           # data statis
    ├── router/         # index.ts
    ├── stores/         # adminInfographics
    ├── types/          # index.ts
    ├── utils/          # image.ts
    └── views/          # halaman (termasuk admin/)
```

### 4.2 Root Configuration

- **`package.json`**: metadata, scripts (`dev`, `build`, `preview`), dependencies.
- **`vite.config.ts`**: plugin Vue + Tailwind v4, alias `@` → `src`.
- **`tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json`**: project references, strict mode.
- **`.env.development` / `.env.production`**: `VITE_API_BASE_URL`.
- **`index.html`**: entry HTML (font Inter, mount `#app`).

### 4.3 Entry Point

- **`src/main.ts`**: create app, register router, mount.
- **`src/App.vue`**: root layout (navbar, router-view, footer). Tema terang default (tanpa toggle).
- **`src/style.css`**: Tailwind v4 import + global styles.

### 4.4 Core Directories

- **`src/api/`**: `client.ts` (Axios instance + interceptor), `dataset.api.ts`, `chart.api.ts`, `umkmCatalog.api.ts`, `infographic.api.ts`, `publication.api.ts`.
- **`src/adapters/`**: `dataset.adapter.ts`, `chart.adapter.ts`, `metadata.adapter.ts`.
- **`src/components/`**:
  - `base/`: `BaseButton`, `BaseInput`, `BaseSelect`, `BaseCard`, `BaseBadge`, `BasePagination`, `BaseSkeleton`
  - `layout/`: `AppNavbar`, `MobileNavigation`, `AppFooter`, `PageContainer`, `AppBreadcrumb`
  - `common/`: `DemoDataNotice`, `EmptyState`, `ErrorState`, `LoadingState`, `ScrollReveal`, `StatCard`
  - `dataset/`: `DatasetCard`, `DatasetFilterBar`, `DatasetSummary`, `DatasetTabs`, `DatasetTable`, `DatasetMetadata`, `DatasetMetadataIndikator`, `DatasetMetadataKegiatan`, `DatasetMetadataVariabel`
  - `dashboard/`: `DashboardCard`, `DashboardFilterBar`, `CategoryDistributionChart`, `UmkmProductCard`, `UmkmStoreCard`
  - `home/`: `HomeSearch`, `HomeDataTrends`, `HomeSummaryCard`
  - `publication/`: `PublicationCard`
  - `infographic/`: `InfographicCard`, `InfographicModal`
  - `admin/`: `AdminLayout`, `AdminInfographicForm`
- **`src/composables/`**: `useScrollReveal`, `useCountUp`, `useDownload` (CSV/Excel/PDF), `useAuth` (admin JWT). (Theme toggle tidak dipakai; tema terang default.)
- **`src/data/`**: `categories.ts`, `agencies.ts`, `datasets.ts`, `datasetRows.ts`, `metadataTemplate.ts`, `dashboards.ts`, `homeDashboard.ts`, `umkmPoints.ts`, `commodityPrices.ts`.
- **`src/router/index.ts`**: route config (lazy loading, scrollBehavior, 404, admin guard meta).
- **`src/stores/adminInfographics.ts`**: state admin infografis.
- **`src/types/index.ts`**: definisi tipe.
- **`src/utils/image.ts`**: helper gambar.
- **`src/views/`**: halaman (termasuk `admin/`).

---

## 5. Routing & Halaman

Semua route lazy-loaded. Daftar lengkap:

| Path | View | Keterangan |
| :--- | :--- | :--- |
| `/` | HomeView | Landing |
| `/dataset` | DatasetListView | Katalog + filter + pagination |
| `/dataset/:slug` | DatasetDetailView | Detail (tab Tabel & Metadata) |
| `/dashboard` | DashboardListView | Daftar dashboard |
| `/dashboard/sebaran-umkm` | UmkmDashboardView | Dashboard UMKM |
| `/dashboard/katalog-produk-umkm` | UmkmCatalogView | Katalog produk & toko UMKM |
| `/dashboard/data-stunting` | ComingSoonView | Placeholder (webview ke dasting.malangkab.go.id) |
| `/infografis` | InfographicsListView | Infografis |
| `/permohonan`, `/jadwal-kegiatan` | ComingSoonView | Placeholder |
| `/grafik` | ChartsView | Grafik (ECharts) |
| `/publikasi` | PublicationListView | Publikasi |
| `/tentang`, `/kebijakan-privasi` | About/Privacy | Informasi |
| `/:pathMatch(.*)*` | NotFoundView | 404 |
| `/admin/login` | AdminLoginView | Login admin (public) |
| `/admin/infografis` | AdminInfografisView | Kelola infografis (requiresAuth) |

> Catatan: card **Panel Harga Komoditas** dan **Data Stunting** di daftar dashboard merupakan webview ke `https://siharkepo.malangkab.go.id` dan `https://dasting.malangkab.go.id`, bukan fitur internal. Keduanya tidak diimplementasikan sebagai modul frontend. Grafik dataset tidak ditampilkan di menu Dataset; visualisasi chart tersedia di menu **Grafik**.

---

## 6. Komponen

Ringkasan pengelompokan (lihat 4.4). Komponen reusable di `base/`, layout di `layout/`, state UI di `common/`. Komponen domain: `dataset/`, `dashboard/`, `home/`, `publication/`, `infographic/`, `admin/`. Tidak ada `ThemeToggle` (tema terang default).

---

## 7. Layer Data, Adapter & State

- **API** (`src/api/*`): modul endpoint + `client.ts` (Axios).
- **Adapters** (`src/adapters/*`): normalisasi respons backend.
- **Composables**: `useScrollReveal`, `useCountUp`, `useDownload`, `useAuth`.
- **Stores**: `adminInfographics.ts` (state admin).
- **Data statis** (`src/data/*`): kategori, instansi, dataset, baris tabel, metadata template, poin UMKM, harga komoditas, dashboard, home dashboard.

---

## 8. Fitur Utama

- **Katalog Dataset**: pencarian, filter (kategori/OPD/tahun), sorting, pagination, query URL (Vue Router).
- **Detail Dataset**: ringkasan statistik + tab Tabel (search/sort/pagination/export CSV/Excel) dan tab Metadata Indikator (export PDF). Chart dataset tidak digunakan di sini.
- **Grafik**: halaman `/grafik` menampilkan visualisasi ECharts (line, bar, pie, donut, grouped) dari data dummy/backend.
- **Dashboard Sebaran UMKM**: dashboard UMKM (tanpa peta Leaflet; data dummy/list).
- **Katalog UMKM**: produk & toko dengan filter marketplace, search, sort, pagination (dari backend).
- **Infografis**: daftar + modal; admin CRUD dengan JWT.
- **Publikasi**: daftar publikasi.
- **Tema**: terang (default), tanpa toggle.

---

## 9. Alur Kerja & Mekanisme Frontend

1. **Startup**: `main.ts` membuat app, register router, mount. `App.vue` memuat layout & tema terang default.
2. **Navigasi**: route lazy-loaded; `scrollBehavior` scroll ke atas (kecuali savedPosition).
3. **Data Fetching**: view memanggil modul API → `client.ts` (Axios) → backend BFF. Adapter menormalisasi respons ke tipe.
4. **Admin Auth**: `useAuth` menyimpan `admin_access_token`/`admin_refresh_token` di `localStorage`; interceptor auto-refresh pada 401; redirect ke `/admin/login` jika gagal.
5. **Export**: `useDownload` menghasilkan CSV/Excel/PDF dari data yang ditampilkan (jsPDF/xlsx).
6. **Chart**: `ChartsView` memasang spec ECharts (dari data dummy/backend).
7. **Filter Katalog**: tersimpan di query URL via Vue Router (`q`, `category`, `year`, `sort`, dll.).
8. **State UI**: loading/empty/error state per halaman; skeleton saat loading.

---

## 10. Tema & Responsivitas

- Tema terang default; tidak ada toggle pergantian tema.
- Responsive: grid adaptif (desktop/tablet/mobile), tabel horizontal scroll, drawer mobile.
- Animasi scroll ringan via `ScrollReveal` (menghormati `prefers-reduced-motion`).

---

## 11. Panduan Instalasi & Penggunaan

Prasyarat: Node.js 20.x, npm 9+.

```bash
cd "D:\INTERNSHIP\Code Project\portaldata-ex"
npm install
npm run dev
```

Dev server: `http://localhost:5173`. Pastikan backend BFF berjalan di `http://localhost:3000` (atau sesuaikan `VITE_API_BASE_URL`).

---

## 12. Environment Variables

File `.env.development` / `.env.production`:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
```

Untuk production, arahkan ke URL backend yang dideploy.

---

## 13. Scripts

| Script | Keterangan |
| :--- | :--- |
| `npm run dev` | Vite dev server (HMR) |
| `npm run build` | `vue-tsc -b && vite build` (typecheck + build) |
| `npm run preview` | Preview build produksi |

---

## 14. Konvensi Kode

- Vue 3 Composition API + `<script setup lang="ts">`.
- TypeScript strict; alias `@/*` → `src/`.
- Tailwind CSS v4 via plugin Vite; hindari inline style.
- Komponen reusable; pisahkan data, type, composable, component.
- Filter katalog tersimpan di query URL.
- Tidak ada komentar kecuali diminta (lihat `AGENTS.md`).

---

## 15. Deployment

Build produksi:

```bash
npm run build
```

Output di `dist/`. Deployable ke Vercel/Netlify sebagai static site. Pastikan `VITE_API_BASE_URL` di-set di environment deployment dan CORS backend mengizinkan origin frontend (`http://localhost:5173` lokal, `https://portaldata-ex.vercel.app` live).

---

## 16. Keamanan & Catatan Operasional

- Backend BFF wajib tersedia; jika tidak, fitur data akan gagal (tampilkan error state).
- Admin auth menggunakan JWT + refresh token di `localStorage`; token expired → redirect `/admin/login`.
- Jangan commit `.env*` berisi secret (sudah di `.gitignore`).
- CORS whitelist backend: tambah origin baru di `src/app.ts` backend bila perlu.
- `npm run build` saat ini memiliki error TypeScript pre-existing (mis. `AppFooter.vue`, `ChartsView.vue`) yang tidak terkait dokumentasi; perlu dibersihkan terpisah.
- Leaflet tersedia di dependencies tetapi tidak digunakan saat ini; peta UMKM tidak dirender.

---

<p align="center">
  <b>PortalData Kabupaten Malang — Frontend</b> &bull; Vue 3 + TypeScript + Vite
</p>
