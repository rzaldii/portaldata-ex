export type ThemeMode = 'light' | 'dark';


// DATASET
export interface Category {
  id: string;
  name: string;
  slug: string;
  datasetCount: number;
  icon: string;
  image: string;
}

export interface Agency {
  id: string;
  name: string;
  slug: string;
}

export interface SummaryStatistic {
  label: string;
  value: string | number;
  icon?: string;
}

export interface MetadataItem {
  kode: string;
  nama: string;
  ukuran: string;
  satuan: string;
  produsenData: string;
  bidangUrusan: string;
  frekuensi: string;
}

export interface MetadataKegiatan {
  blok1: {
    judulKegiatan: string;
    tahun: string | number;
    jenisStatistik: string;
    caraPengumpulanData: string;
    sektorKegiatan: string;
    identitasRekomendasi: string;
    instansiPenyelenggara: string | {
      nama: string;
      alamat?: string;
      telepon?: string;
      faksimile?: string;
      email?: string;
    };
  };
  blok2: {
    eselon1: string;
    eselon2: string;
    penanggungJawabTeknis: string;
    jabatan: string;
    alamat: string;
    telepon: string;
    faksimile: string;
    email: string;
  };
  blok3: {
    latarBelakang: string;
    tujuanKegiatan: string;
    rencanaJadwal: string | {
      perencanaan?: string;
      desain?: string;
      pengumpulan?: string;
      pengolahan?: string;
      analisis?: string;
      diseminasi?: string;
      evaluasi?: string;
    };
    variabelYangDikumpulkan: string[];
  };
  blok4: {
    frekuensiPenyelenggaraan: string;
    pelaksanaanKegiatanBerulang: string;
    tipePengumpulanData: string;
    cakupanWilayah: string;
    cakupanKegiatan: string;
    metodePengumpulanData: string;
    saranaPengumpulanData: string;
    unitPengumpulanData: string;
  };
  blok5: {
    ujiCobaSurvey: string;
    metodePemeriksaanKualitas: string;
    penyesuaianNonRespon: string;
    petugasPengumpulanData: string;
    persyaratanPendidikanTerendah: string;
    jumlahPetugas: string | {
      supervisor?: string;
      enumerator?: string;
    };
    pelatihanPetugas: string;
  };
  blok6: {
    tahapanPengolahan: string | {
      editing?: string;
      coding?: string;
      dataEntry?: string;
      validasi?: string;
    };
    metodeAnalisis: string;
    unitAnalisis: string;
    tingkatPenyajian: string;
  };
  blok7: {
    produkData: string;
  };
}

export interface MetadataVariabelItem {
  id?: number | string;
  namaVariabel: string;
  aliasKode: string;
  definisi: string;
  konsep: string;
  referensi: string;
  periode: string;
  ukuran: string;
  satuan: string;
  tipeData: string;
  klasifikasiIsian: string;
  pertanyaan: string;
  aturanValidasi: string;
  aksesUmum: string;
}

export interface MetadataIndikatorItem {
  id?: number | string;
  namaIndikator: string;
  aliasKode: string;
  definisi: string;
  konsep: string;
  interpretasi: string;
  metodeRumus: string;
  ukuran: string;
  satuan: string;
  klasifikasiPenyajian: string;
  indikatorKomposit: string;
  levelEstimasi: string;
  aksesUmum: string;
}

export interface FullMetadata {
  kegiatan: MetadataKegiatan;
  variabel: MetadataVariabelItem[];
  indikator: MetadataIndikatorItem[];
}

export interface ColumnDef {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'string' | 'number' | 'date';
}

export interface ChartConfig {
  type: 'line' | 'area' | 'bar' | 'horizontal-bar' | 'grouped-bar' | 'donut';
  xKey?: string;
  yKeys?: string[];
  labels?: string[];
  seriesNames?: string[];
  unit?: string;
  source?: string;
  filterKeys?: string[];
}

export interface Dataset {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  categoryId: string;
  agencyId: string;
  sumberData?: string;
  releaseDate: string;
  updatedAt: string;
  frequency: string;
  availableYears: number[];
  imageUrl?: string;
  isDemo: boolean;
  summaryStatistics: SummaryStatistic[];
  metadata: MetadataItem;
  columns: ColumnDef[];
  chartConfig: ChartConfig;
}

export interface DatasetRow {
  datasetId: string;
  rows: Record<string, string | number>[];
}

export type SortOrder = 'latest' | 'oldest' | 'az' | 'za';

export interface FilterState {
  q: string;
  category: string;
  agency: string;
  year: string;
  sort: SortOrder;
}


// DASHBOARD
export interface Dashboard {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl?: string;
  route: string;
}

export interface UmkmPoint {
  id: string;
  name: string;
  jenisUsaha: string;
  skalaUsaha: 'Mikro' | 'Kecil' | 'Menengah';
  kecamatan: string;
  lat: number;
  lng: number;
}

export interface CommodityPrice {
  id: string;
  komoditas: string;
  tanggal: string;
  harga: number;
  satuan: string;
  sumber: string;
  mataUang: string;
}

export interface UmkmProduct {
  id: number;
  product_url: string;
  image_url: string | null;
  product_name: string;
  price: string;
  rating: string;
  sold_count: string;
  location: string | null;
  store_name: string | null;
  store_id: number | null;
  business_category: string | null;
  kabupaten: string | null;
  kecamatan: string | null;
  umkm_status: 'verified' | 'candidate' | 'rejected' | null;
  marketplace: string;
  source_product_id: string | null;
  source_updated_at: string | null;
  ingestion_run_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface UmkmStore {
  id: number;
  store_url: string;
  image_url: string | null;
  store_name: string;
  rating: string;
  sold_count: string;
  location_text: string | null;
  kabupaten: string | null;
  kecamatan: string | null;
  business_category: string | null;
  umkm_status: 'verified' | 'candidate' | 'rejected' | null;
  verification_method: string | null;
  verified_at: string | null;
  verified_by: string | null;
  verification_notes: string | null;
  verification_source: string | null;
  source_store_id: string | null;
  source_updated_at: string | null;
  last_checked_at: string | null;
  is_active: boolean;
  marketplace: string;
  ingestion_run_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface UmkmPagination {
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

export interface UmkmProductResponse {
  success: boolean;
  data: UmkmProduct[];
  meta: UmkmPagination;
}

export interface UmkmStoreResponse {
  success: boolean;
  data: UmkmStore[];
  meta: UmkmPagination;
}

export interface UmkmQuery {
  page?: number;
  perPage?: number;
  search?: string;
  marketplace?: string;
  sort?: string;
  kabupaten?: string;
  kecamatan?: string;
  business_category?: string;
  umkm_status?: 'verified' | 'candidate' | 'rejected' | 'all';
  source?: 'tokopedia' | 'shopee' | 'all';
}