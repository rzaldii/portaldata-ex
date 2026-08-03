# PRD — PortalData Frontend Prototype

## 1. Ringkasan Project

**Nama project:** PortalData  
**Jenis project:** Frontend prototype  
**Tujuan:** Membuat gambaran website portal data publik Kabupaten Malang yang modern, responsif, cepat, dan mudah dipahami untuk dipresentasikan kepada supervisor.

Project ini hanya berfokus pada tampilan frontend. Tidak ada backend, database, autentikasi, atau integrasi API. Seluruh data menggunakan dummy data lokal agar semua halaman dan interaksi dapat didemonstrasikan.

Website dibuat menggunakan:

- Vue 3
- TypeScript
- Vite
- Tailwind CSS
- Vue Router
- Apache ECharts
- Leaflet
- Motion for Vue atau animasi berbasis Intersection Observer
- Font Inter

---

## 2. Tujuan Produk

PortalData harus memberikan gambaran portal data publik yang:

- menampilkan katalog dataset secara lebih modern daripada tabel statis;
- menyediakan pencarian dan filter dataset;
- menampilkan detail dataset dalam bentuk tabel, metadata, dan grafik;
- menyediakan beberapa visualisasi dashboard;
- menampilkan peta sebaran UMKM;
- menampilkan panel harga komoditas;
- terlihat profesional dan tetap memiliki kesan website pemerintahan;
- responsif pada desktop, tablet, dan mobile;
- memiliki light mode dan dark mode;
- mudah dikembangkan ketika API asli tersedia.

---

## 3. Batasan Scope

### Termasuk

- landing page;
- halaman katalog dataset;
- halaman detail dataset;
- tab tabel;
- tab metadata indikator;
- tab grafik;
- halaman daftar dashboard;
- Dashboard Sebaran UMKM;
- Panel Harga Komoditas;
- pencarian dan filter berbasis dummy data;
- pagination frontend;
- download file dummy CSV, Excel, dan PDF;
- light mode dan dark mode;
- animasi saat section masuk viewport;
- loading skeleton;
- empty state;
- error state simulasi;
- responsive navigation;
- placeholder gambar;
- data dummy lokal.

### Tidak termasuk

- backend;
- API;
- database;
- login dan register;
- admin panel;
- laporan atau aduan;
- penyimpanan data pengguna;
- autentikasi;
- sinkronisasi data;
- upload file;
- CRUD data;
- data resmi Kabupaten Malang.

---

## 4. Target Pengguna

- masyarakat umum;
- mahasiswa dan peneliti;
- pelaku usaha;
- perangkat daerah;
- pengguna yang ingin melihat dan mengunduh data publik.

---

## 5. Struktur Halaman

```text
/
├── /dataset
│   └── /dataset/:slug
├── /dashboard
│   ├── /dashboard/sebaran-umkm
│   └── /dashboard/harga-komoditas
├── /tentang
├── /kebijakan-privasi
└── /404
```

---

## 6. Identitas Visual

### Gaya desain

- modern tetapi tetap memiliki kesan pemerintahan;
- tidak meniru referensi secara persis;
- tidak menggunakan emoji sebagai elemen UI;
- tidak menggunakan gradient berlebihan;
- tidak menggunakan full rounded pada semua komponen;
- hindari shadow tebal;
- gunakan border tipis dan spacing yang rapi;
- fokus utama tetap pada keterbacaan data.

### Warna

Warna utama menggunakan merah marun.

Contoh arah warna:

```text
Primary: marun
Primary hover: marun lebih gelap
Background light: putih
Surface light: abu-abu sangat muda
Text light: hampir hitam
Background dark: abu-abu sangat gelap
Surface dark: abu-abu gelap
Text dark: putih lembut
Border: abu-abu netral
Success: hijau
Warning: kuning tua
Error: merah
```

### Radius

```text
Button: 8px
Input: 8px
Card: 10–12px
Badge: 6px
Modal atau drawer: 12px
```

### Typography

- font utama: Inter;
- heading tegas tetapi tidak terlalu besar;
- body text mudah dibaca;
- gunakan hierarchy yang jelas antara judul, subjudul, label, dan metadata.

---

## 7. Navbar

### Desktop

Navbar sticky di bagian atas.

Isi:

- teks logo `PortalData` di kiri;
- menu Beranda;
- menu Dataset;
- menu Visualisasi Dashboard;
- tombol theme toggle di sisi paling kanan.

Ketentuan:

- menu aktif memiliki indikator warna atau garis bawah;
- background navbar sedikit transparan saat scroll;
- tidak ada menu login atau register;
- theme toggle menggunakan ikon matahari dan bulan;
- light mode menjadi default;
- pilihan tema disimpan di `localStorage`.

### Mobile

- logo di kiri;
- theme toggle dan hamburger di kanan;
- menu muncul dalam drawer atau panel;
- transisi ringan;
- menu dapat ditutup setelah item dipilih.

---

## 8. Landing Page

Urutan section:

1. navbar;
2. hero;
3. statistik portal;
4. kategori dataset;
5. dataset terbaru;
6. dashboard unggulan;
7. keunggulan PortalData;
8. call-to-action;
9. footer.

### 8.1 Hero

Gunakan layout dua kolom pada desktop dan satu kolom pada mobile.

Teks:

**Judul:**

> Data Terbuka untuk Kabupaten Malang yang Lebih Baik

**Deskripsi:**

> PortalData menyediakan akses yang mudah terhadap berbagai dataset publik untuk mendukung transparansi, perencanaan, penelitian, dan pengambilan keputusan berbasis data.

Tombol:

- Jelajahi Dataset;
- Lihat Dashboard.

Bagian kanan menggunakan placeholder gambar dengan rasio yang konsisten.

Tidak ada search bar pada hero.

### 8.2 Statistik Portal

Tampilkan empat statistik:

- 12 Dataset;
- 8 Kategori;
- 6 OPD;
- 2 Dashboard.

Gunakan card sederhana. Angka boleh memiliki count-up animation saat section pertama kali terlihat.

### 8.3 Kategori Dataset

Kategori:

- Kesehatan;
- Pendidikan;
- Pertanian;
- Pangan;
- Ekonomi dan UMKM;
- Lingkungan Hidup;
- Kependudukan;
- Komunikasi dan Informatika.

Setiap card menampilkan:

- placeholder gambar;
- nama kategori;
- jumlah dataset.

Saat diklik, arahkan ke:

```text
/dataset?category=slug-kategori
```

### 8.4 Dataset Terbaru

Tampilkan empat dataset terbaru.

Setiap card menampilkan:

- placeholder kategori;
- judul;
- kategori;
- OPD;
- tanggal rilis.

Seluruh card dapat diklik.

### 8.5 Dashboard Unggulan

Tampilkan dua card:

- Dashboard Sebaran UMKM;
- Panel Harga Komoditas.

Masing-masing berisi placeholder gambar, deskripsi singkat, dan tombol buka dashboard.

### 8.6 Keunggulan PortalData

Tampilkan tiga sampai enam keunggulan:

- mudah diakses;
- data terstruktur;
- visualisasi dinamis;
- format terbuka;
- responsif;
- mudah dipahami.

### 8.7 Call-to-Action

Judul:

> Mulai Jelajahi Data Sekarang

Tombol:

- Jelajahi Dataset.

---

## 9. Halaman Katalog Dataset

### Header halaman

Tampilkan:

- breadcrumb;
- judul `Katalog Dataset`;
- deskripsi singkat.

### Filter

Posisi filter berada di atas daftar dataset.

Komponen:

- search input;
- dropdown kategori;
- dropdown OPD;
- dropdown tahun;
- dropdown urutan;
- tombol reset.

Pilihan urutan:

- terbaru;
- terlama;
- judul A–Z;
- judul Z–A.

Filter harus tersimpan di query URL menggunakan Vue Router.

Contoh:

```text
/dataset?q=penduduk&category=kependudukan&year=2024&sort=latest
```

### Card dataset

Desktop:

- dua card per baris;
- layout horizontal;
- gambar di kiri;
- informasi di kanan.

Mobile:

- satu card per baris;
- layout menjadi vertikal.

Informasi card:

- judul dataset;
- kategori;
- OPD;
- tanggal rilis.

Seluruh card dapat diklik.

Hover:

- border berubah marun;
- card naik sedikit;
- shadow bertambah tipis.

### Pagination

Gunakan pagination frontend.

Pilihan jumlah dataset per halaman:

- 6;
- 10;
- 12.

Tampilkan jumlah hasil.

### State

Sediakan:

- loading skeleton;
- empty state;
- error state simulasi.

Empty state:

> Tidak ada dataset yang sesuai dengan filter.

Tombol:

> Reset Filter

---

## 10. Halaman Detail Dataset

### Header detail

Tampilkan:

- breadcrumb;
- judul dataset;
- kategori;
- ringkasan;
- OPD;
- tanggal rilis;
- terakhir diperbarui;
- frekuensi;
- label data demonstrasi.

Gunakan peringatan:

> Data yang ditampilkan merupakan data demonstrasi dan bukan data resmi Pemerintah Kabupaten Malang.

### Ringkasan statistik

Ringkasan selalu tampil di atas tab.

Gunakan empat card:

- total data;
- periode data;
- nilai terbaru;
- terakhir diperbarui.

Nilai tertinggi, terendah, atau rata-rata boleh tampil hanya pada dataset tertentu.

### Tab

Urutan tab:

1. Tabel;
2. Metadata Indikator;
3. Grafik.

Tab Tabel aktif pertama.

---

## 11. Tab Tabel

Fitur:

- tabel dinamis;
- search dalam tabel;
- filter tahun;
- filter wilayah bila tersedia;
- sorting kolom;
- pagination frontend;
- pilihan 10, 20, 50, dan 100 data per halaman;
- tombol Unduh CSV;
- tombol Unduh Excel;
- horizontal scroll pada mobile.

Gunakan data dummy dari file lokal.

Tombol download cukup menghasilkan file dari data dummy menggunakan JavaScript di browser.

Kolom tabel harus berbeda sesuai dataset.

Contoh dataset penduduk:

- Tahun;
- Wilayah;
- Jumlah Penduduk;
- Satuan.

Contoh dataset cuaca:

- Tanggal;
- Lokasi;
- Curah Hujan;
- Suhu;
- Satuan.

---

## 12. Tab Metadata Indikator

Tampilkan metadata berikut:

- Kode;
- Nama;
- Konsep;
- Definisi;
- Metode/Rumus Perhitungan;
- Ukuran;
- Satuan;
- Klasifikasi;
- Topik;
- Sub Topik;
- Interpretasi;
- Produsen Data;
- Bidang Urusan;
- Frekuensi;
- Kode SDSN.

Tombol `Unduh PDF` hanya tampil pada tab metadata.

PDF dapat dibuat dari dummy metadata menggunakan library frontend seperti jsPDF.

PDF hanya memuat metadata, bukan tabel data.

---

## 13. Tab Grafik

Gunakan Apache ECharts.

Fitur:

- tooltip;
- legend bila dibutuhkan;
- label sumbu;
- satuan;
- sumber data;
- responsive resize;
- filter periode;
- filter wilayah bila tersedia;
- filter indikator bila tersedia.

Jenis grafik yang digunakan:

- line chart;
- area chart;
- bar chart;
- horizontal bar chart;
- grouped bar chart;
- donut chart.

Jenis grafik ditentukan berdasarkan konfigurasi dataset, bukan dipilih bebas oleh pengguna.

---

## 14. Halaman Daftar Dashboard

Tampilkan dua card dashboard:

### Dashboard Sebaran UMKM

Deskripsi:

> Visualisasi sebaran lokasi dan kategori UMKM menggunakan peta interaktif.

### Panel Harga Komoditas

Deskripsi:

> Visualisasi tren dan perbandingan harga beberapa komoditas.

Setiap card berisi:

- placeholder gambar;
- judul;
- deskripsi;
- jumlah indikator;
- tombol Buka Dashboard.

Seluruh card dapat diklik.

---

## 15. Dashboard Sebaran UMKM

Gunakan Leaflet dan dummy marker di wilayah Kabupaten Malang.

### Filter

- kecamatan;
- jenis usaha;
- skala usaha;
- reset filter.

### KPI

- total UMKM;
- jumlah kecamatan;
- kategori usaha terbanyak;
- jumlah usaha skala mikro.

### Peta

- marker interaktif;
- popup saat marker diklik;
- auto-fit bounds sesuai hasil filter;
- marker dan daftar harus tersinkronisasi.

Popup menampilkan:

- nama usaha dummy;
- jenis usaha;
- skala usaha;
- kecamatan;
- status demonstrasi.

### Daftar UMKM

Tampilkan daftar di samping peta pada desktop dan di bawah peta pada mobile.

Klik item daftar harus memusatkan peta ke marker terkait.

### Grafik

Tampilkan horizontal bar chart distribusi jenis usaha.

### Data dummy UMKM

Gunakan sekitar 60–100 marker.

Kecamatan contoh:

- Kepanjen;
- Singosari;
- Lawang;
- Turen;
- Pakis;
- Karangploso;
- Gondanglegi;
- Pujon.

Jenis usaha:

- Kuliner;
- Fashion;
- Kerajinan;
- Retail;
- Jasa;
- Pertanian Olahan.

Skala:

- Mikro;
- Kecil;
- Menengah.

Jangan gunakan:

- nama pemilik;
- nomor telepon;
- alamat lengkap;
- nama usaha nyata.

---

## 16. Panel Harga Komoditas

### Filter

- komoditas;
- negara atau wilayah sumber;
- periode;
- reset filter.

### Komoditas

- Beras;
- Cabai;
- Bawang Merah;
- Gula;
- Jagung;
- Kedelai.

### KPI

- harga terbaru;
- harga tertinggi;
- harga terendah;
- persentase perubahan.

### Visualisasi

- line chart tren harga;
- bar chart perbandingan komoditas;
- tabel harga terbaru.

Gunakan dummy data yang jelas diberi label demonstrasi.

Tampilkan:

- mata uang;
- satuan;
- sumber dummy;
- tanggal pembaruan.

---

## 17. Data Dummy

Simpan data lokal di folder terpisah.

Rekomendasi:

```text
src/
└── data/
    ├── categories.ts
    ├── agencies.ts
    ├── datasets.ts
    ├── datasetRows.ts
    ├── metadata.ts
    ├── dashboards.ts
    ├── umkmPoints.ts
    └── commodityPrices.ts
```

Buat 12 dataset:

1. Jumlah Penduduk Indonesia Menurut Tahun;
2. Persentase Penduduk Perkotaan;
3. Angka Harapan Hidup;
4. Angka Kematian Balita;
5. Partisipasi Pendidikan Menengah;
6. Persentase Pengguna Internet;
7. Persentase Luas Lahan Pertanian;
8. Persentase Luas Kawasan Hutan;
9. Curah Hujan Wilayah Kabupaten Malang;
10. Suhu Rata-Rata Wilayah Kabupaten Malang;
11. Harga Produsen Komoditas Pertanian;
12. Sebaran UMKM Menurut Jenis Usaha.

Setiap dataset harus memiliki:

- id;
- slug;
- title;
- summary;
- description;
- category;
- agency;
- releaseDate;
- updatedAt;
- frequency;
- availableYears;
- imageUrl;
- isDemo;
- summaryStatistics;
- metadata;
- columns;
- rows;
- chartConfig.

---

## 18. Struktur Komponen Vue

Gunakan komponen reusable.

```text
src/
├── components/
│   ├── base/
│   │   ├── BaseButton.vue
│   │   ├── BaseInput.vue
│   │   ├── BaseSelect.vue
│   │   ├── BaseCard.vue
│   │   ├── BaseBadge.vue
│   │   ├── BasePagination.vue
│   │   └── BaseSkeleton.vue
│   ├── layout/
│   │   ├── AppNavbar.vue
│   │   ├── MobileNavigation.vue
│   │   ├── AppFooter.vue
│   │   ├── PageContainer.vue
│   │   └── AppBreadcrumb.vue
│   ├── common/
│   │   ├── ThemeToggle.vue
│   │   ├── DemoDataNotice.vue
│   │   ├── EmptyState.vue
│   │   ├── ErrorState.vue
│   │   ├── LoadingState.vue
│   │   ├── ScrollReveal.vue
│   │   └── StatCard.vue
│   ├── dataset/
│   │   ├── DatasetCard.vue
│   │   ├── DatasetFilterBar.vue
│   │   ├── DatasetSummary.vue
│   │   ├── DatasetTabs.vue
│   │   ├── DatasetTable.vue
│   │   ├── DatasetMetadata.vue
│   │   └── DatasetChart.vue
│   └── dashboard/
│       ├── DashboardCard.vue
│       ├── DashboardFilterBar.vue
│       ├── UmkmMap.vue
│       ├── UmkmList.vue
│       ├── CommodityTrendChart.vue
│       └── CategoryDistributionChart.vue
```

Views:

```text
src/views/
├── HomeView.vue
├── DatasetListView.vue
├── DatasetDetailView.vue
├── DashboardListView.vue
├── UmkmDashboardView.vue
├── CommodityDashboardView.vue
├── AboutView.vue
├── PrivacyView.vue
└── NotFoundView.vue
```

---

## 19. Animasi

Gunakan animasi scroll ringan.

Pola:

```text
Opacity: 0 → 1
Translate Y: 16–24px → 0
Duration: 350–500ms
Stagger: 50–80ms
Repeat: satu kali
```

Animasi digunakan pada:

- statistik;
- card kategori;
- dataset terbaru;
- card dashboard;
- section keunggulan;
- call-to-action.

Jangan berikan animasi berlebihan pada:

- tabel;
- setiap baris data;
- input;
- filter;
- navbar.

Hormati `prefers-reduced-motion`.

---

## 20. Responsivitas

### Desktop

- hero dua kolom;
- statistik empat kolom;
- kategori empat kolom;
- dataset dua card per baris;
- peta dan daftar berdampingan.

### Tablet

- hero tetap dua kolom bila cukup;
- kategori dua atau empat kolom;
- dataset dua card per baris;
- filter dapat membungkus.

### Mobile

- navbar hamburger;
- hero satu kolom;
- statistik dua kolom;
- kategori dua kolom;
- dataset satu card per baris;
- filter bertumpuk atau drawer;
- tabel horizontal scroll;
- peta di atas daftar;
- KPI dua atau satu kolom.

Tidak boleh ada komponen utama yang terpotong.

---

## 21. State Aplikasi

Setiap halaman berbasis data harus memiliki:

### Loading

Gunakan skeleton yang menyerupai komponen asli.

### Empty

Contoh:

> Tidak ada dataset yang sesuai dengan filter.

### Error

Sediakan simulasi error state:

> Data belum dapat dimuat. Silakan coba kembali.

### Success

Tampilkan data dummy normal.

---

## 22. Footer

Footer berisi:

- deskripsi PortalData;
- menu Beranda;
- menu Dataset;
- menu Visualisasi Dashboard;
- Tentang PortalData;
- Kebijakan Privasi;
- placeholder alamat;
- placeholder email;
- copyright;
- pemberitahuan data demonstrasi.

Teks:

> PortalData saat ini merupakan prototype. Seluruh data yang ditampilkan digunakan untuk keperluan demonstrasi dan bukan data resmi Pemerintah Kabupaten Malang.

---

## 23. Kebutuhan Teknis

- gunakan Vue 3 Composition API;
- gunakan `<script setup lang="ts">`;
- gunakan TypeScript strict mode;
- gunakan Vue Router;
- gunakan Tailwind CSS;
- hindari inline style;
- gunakan reusable component;
- gunakan computed property untuk filter;
- gunakan query URL untuk filter katalog;
- gunakan lazy loading route;
- gunakan `localStorage` untuk tema;
- gunakan dynamic import untuk halaman dashboard bila diperlukan;
- jangan gunakan state management global jika belum diperlukan;
- jangan menaruh seluruh logic di satu file;
- jangan menggunakan data hardcoded langsung di template;
- pisahkan dummy data, type, composable, dan component.

---

## 24. Kriteria Penerimaan

### Umum

- [ ] Project berjalan menggunakan `npm run dev`.
- [ ] Tidak ada error TypeScript.
- [ ] Tidak ada console error utama.
- [ ] Semua route dapat dibuka.
- [ ] Layout responsif.
- [ ] Light mode aktif secara default.
- [ ] Dark mode dapat digunakan.
- [ ] Tema tersimpan setelah refresh.
- [ ] Animasi scroll halus.
- [ ] Data demonstrasi diberi label jelas.

### Landing page

- [ ] Hero tampil sesuai desain.
- [ ] Tombol hero bekerja.
- [ ] Statistik tampil.
- [ ] Kategori dapat diklik.
- [ ] Dataset terbaru dapat dibuka.
- [ ] Dashboard unggulan dapat dibuka.

### Katalog dataset

- [ ] Search bekerja.
- [ ] Filter kategori bekerja.
- [ ] Filter OPD bekerja.
- [ ] Filter tahun bekerja.
- [ ] Sorting bekerja.
- [ ] Reset filter bekerja.
- [ ] Query URL berubah.
- [ ] Pagination bekerja.
- [ ] Card responsif.

### Detail dataset

- [ ] Ringkasan selalu tampil.
- [ ] Tab tabel aktif pertama.
- [ ] Search tabel bekerja.
- [ ] Sorting tabel bekerja.
- [ ] Pagination tabel bekerja.
- [ ] CSV dapat diunduh.
- [ ] Excel dapat diunduh.
- [ ] Metadata tampil lengkap.
- [ ] PDF metadata dapat diunduh.
- [ ] Grafik tampil dan responsif.
- [ ] Filter grafik bekerja.

### Dashboard UMKM

- [ ] Marker tampil.
- [ ] Popup bekerja.
- [ ] Filter bekerja.
- [ ] KPI berubah sesuai filter.
- [ ] Daftar dan peta tersinkronisasi.
- [ ] Grafik kategori tampil.

### Panel Harga

- [ ] Filter komoditas bekerja.
- [ ] Filter periode bekerja.
- [ ] KPI berubah.
- [ ] Grafik tren tampil.
- [ ] Grafik perbandingan tampil.
- [ ] Tabel ringkas tampil.
