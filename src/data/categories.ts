import type { Category } from '@/types'

export const HIDDEN_CATEGORY_IDS = new Set([29, 34])

export function isHiddenCategoryId(id: number | string | null | undefined): boolean {
  return id != null && id !== '' && HIDDEN_CATEGORY_IDS.has(Number(id))
}

// Backup bila API tidak mengirim kategoriId (hanya nama kategori).
export const HIDDEN_CATEGORY_NAMES = new Set([
  'kmda (kabupaten malang dalam angka) bps',
  'uji icon',
])

export function isHiddenCategoryName(name: string | null | undefined): boolean {
  return !!name && HIDDEN_CATEGORY_NAMES.has(name.trim().toLocaleLowerCase('id-ID'))
}

export function isHiddenDatasetCategory(item: {
  kategoriId?: number | string | null
  kategori?: { id?: number | string; nama?: string } | string | null
}): boolean {
  if (isHiddenCategoryId(item.kategoriId)) return true
  if (typeof item.kategori === 'string') return isHiddenCategoryName(item.kategori)
  if (item.kategori && typeof item.kategori === 'object') {
    return isHiddenCategoryId(item.kategori.id) || isHiddenCategoryName(item.kategori.nama)
  }
  return false
}

export const categories: Category[] = [
  {
    id: '13',
    name: 'Geografis',
    slug: 'geografis',
    datasetCount: 3,
    icon: 'geographic',
    image: '/images/categories/map.png',
  },
  {
    id: '14',
    name: 'Pemerintahan',
    slug: 'pemerintahan',
    datasetCount: 547,
    icon: 'government',
    image: '/images/categories/government.png',
  },
  {
    id: '15',
    name: 'Sosial',
    slug: 'sosial',
    datasetCount: 373,
    icon: 'social',
    image: '/images/categories/social.png',
  },
  {
    id: '16',
    name: 'Keuangan dan Harga',
    slug: 'keuangan-dan-harga',
    datasetCount: 163,
    icon: 'finance',
    image: '/images/categories/economy.png',
  },
  {
    id: '17',
    name: 'Penduduk dan Tenaga Kerja',
    slug: 'penduduk-dan-tenaga-kerja',
    datasetCount: 141,
    icon: 'population',
    image: '/images/categories/employee.png',
  },
  {
    id: '18',
    name: 'Transportasi, Komunikasi dan Pariwisata',
    slug: 'transportasi-komunikasi-dan-pariwisata',
    datasetCount: 379,
    icon: 'communication',
    image: '/images/categories/destination.png',
  },
  {
    id: '19',
    name: 'Pertanian, Peternakan dan Pangan',
    slug: 'pertanian-peternakan-dan-pangan',
    datasetCount: 378,
    icon: 'agriculture',
    image: '/images/categories/agriculture.png',
  },
  {
    id: '20',
    name: 'Industri dan Energi',
    slug: 'industri-dan-energi',
    datasetCount: 80,
    icon: 'industry',
    image: '/images/categories/factory.png',
  },
  {
    id: '21',
    name: 'Lingkungan',
    slug: 'lingkungan',
    datasetCount: 252,
    icon: 'environment',
    image: '/images/categories/environment.png',
  },
  {
    id: '22',
    name: 'Kecamatan',
    slug: 'kecamatan',
    datasetCount: 1648,
    icon: 'district',
    image: '/images/categories/cityscape.png',
  },
  {
    id: '23',
    name: 'Kelurahan',
    slug: 'kelurahan',
    datasetCount: 185,
    icon: 'village',
    image: '/images/categories/village.png',
  },
  {
    id: '25',
    name: 'Kesehatan',
    slug: 'kesehatan',
    datasetCount: 334,
    icon: 'health',
    image: '/images/categories/health.png',
  },
  {
    id: '26',
    name: 'Pendidikan',
    slug: 'pendidikan',
    datasetCount: 316,
    icon: 'education',
    image: '/images/categories/education.png',
  },
  {
    id: '27',
    name: 'IKU',
    slug: 'iku',
    datasetCount: 6,
    icon: 'iku',
    image: '/images/categories/notes.png',
  },
  {
    id: '28',
    name: 'IKD',
    slug: 'ikd',
    datasetCount: 9,
    icon: 'ikd',
    image: '/images/categories/checklist.png',
  },
  {
    id: '33',
    name: 'IKK (Indikator Kinerja Kunci)',
    slug: 'ikk',
    datasetCount: 9,
    icon: 'ikk',
    image: '/images/categories/indicator.png',
  },
]
