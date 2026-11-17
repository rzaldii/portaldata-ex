import apiClient from './client';

export interface ApiInfographic {
  id: number;
  title: string;
  description: string | null;
  imageUrls: string[];
  category: string;
  tags: string[];
  viewCount: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InfographicListResponse {
  success: boolean;
  message: string;
  data: ApiInfographic[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    totalPages: number;
  };
}

<<<<<<< HEAD
export interface InfographicDetailResponse {
  success: boolean;
  data: ApiInfographic;
=======
// Mock infographic data sourced from https://kamasuta.malangkab.go.id/
// Each infographic now has multiple images (simulating multi-page infographics)
const MOCK_INFOGRAPHICS: ApiInfographic[] = [
  {
    id: 1,
    title: 'Infografis Data Kesehatan Kabupaten Malang',
    description: 'Visualisasi data kesehatan termasuk jumlah fasilitas kesehatan, tenaga medis, dan indikator kesehatan masyarakat di Kabupaten Malang. Infografis ini menampilkan data terkini tentang rumah sakit, puskesmas, tenaga medis, serta capaian indikator kesehatan utama.',
    image_urls: [
      'https://kamasuta.malangkab.go.id/img-infografis/1771558494.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558763.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558810.jpg',
    ],
    category: 'Kesehatan',
    tags: ['RSUD', 'Puskesmas', 'Tenaga Medis', 'Indikator Kesehatan'],
    view_count: 1250,
    created_at: '2024-03-15T08:00:00Z',
    updated_at: '2024-03-15T08:00:00Z',
  },
  {
    id: 2,
    title: 'Infografis Data Pendidikan Kabupaten Malang',
    description: 'Grafik dan statistik pendidikan mulai dari tingkat SD hingga SMA, jumlah sekolah, guru, dan peserta didik di Kabupaten Malang. Mencakup data akses pendidikan, rasio guru-murid, dan fasilitas sekolah.',
    image_urls: [
      'https://kamasuta.malangkab.go.id/img-infografis/1771558763.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558843.jpg',
    ],
    category: 'Pendidikan',
    tags: ['SD', 'SMP', 'SMA', 'Guru', 'Peserta Didik'],
    view_count: 980,
    created_at: '2024-03-20T08:00:00Z',
    updated_at: '2024-03-20T08:00:00Z',
  },
  {
    id: 3,
    title: 'Infografis Data Pertanian dan Pangan',
    description: 'Visualisasi produksi pertanian, luas lahan pertanian, dan ketersediaan pangan di Kabupaten Malang. Menampilkan data komoditas unggulan, luas tanam, produksi, serta ketahanan pangan.',
    image_urls: [
      'https://kamasuta.malangkab.go.id/img-infografis/1771558810.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558892.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558494.jpg',
    ],
    category: 'Pertanian',
    tags: ['Produksi', 'Lahan', 'Pangan', 'Petani'],
    view_count: 750,
    created_at: '2024-03-25T08:00:00Z',
    updated_at: '2024-03-25T08:00:00Z',
  },
  {
    id: 4,
    title: 'Infografis Data Ekonomi dan UMKM',
    description: 'Statistik perkembangan ekonomi, jumlah UMKM, investasi, dan lapangan kerja di Kabupaten Malang. Mencakup data PDRB, pertumbuhan ekonomi, dan perkembangan usaha mikro, kecil, dan menengah.',
    image_urls: [
      'https://kamasuta.malangkab.go.id/img-infografis/1771558843.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558494.jpg',
    ],
    category: 'Ekonomi',
    tags: ['UMKM', 'Investasi', 'Lapangan Kerja', 'PDRB'],
    view_count: 1100,
    created_at: '2024-04-01T08:00:00Z',
    updated_at: '2024-04-01T08:00:00Z',
  },
  {
    id: 5,
    title: 'Infografis Data Kependudukan Kabupaten Malang',
    description: 'Visualisasi data kependudukan including jumlah penduduk, kepadatan, pertumbuhan, dan komposisi usia di Kabupaten Malang. Menampilkan piramida usia, migrasi, dan proyeksi penduduk.',
    image_urls: [
      'https://kamasuta.malangkab.go.id/img-infografis/1771558892.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558763.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558810.jpg',
      'https://kamasuta.malangkab.go.id/img-infografis/1771558843.jpg',
    ],
    category: 'Kependudukan',
    tags: ['Penduduk', 'Kepadatan', 'Pertumbuhan', 'Komposisi Usia'],
    view_count: 1500,
    created_at: '2024-04-10T08:00:00Z',
    updated_at: '2024-04-10T08:00:00Z',
  },
];

// Backward compatibility: get first image as main image
export function getMainImage(infographic: ApiInfographic): string {
  return infographic.image_urls[0] ?? '';
}

function filterInfographics(
  infographics: ApiInfographic[],
  search?: string,
  category?: string
): ApiInfographic[] {
  return infographics.filter((item) => {
    const matchesSearch =
      !search ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = !category || category === 'Semua' || item.category === category;

    return matchesSearch && matchesCategory;
  });
>>>>>>> main
}

// Get infographics list with pagination, search, category filter
export async function getInfographics(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  category?: string;
}) {
  const response = await apiClient.get<InfographicListResponse>('/infographics', {
    params,
  });
  return response.data;
<<<<<<< HEAD
}

// Get single infographic by ID
export async function getInfographicById(id: number): Promise<ApiInfographic | null> {
  try {
    const response = await apiClient.get<InfographicDetailResponse>(`/infographics/${id}`);
    return response.data.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

// Admin: Create infographic
export async function createInfographic(data: {
  title: string;
  description?: string;
  imageUrls: string[];
  category: string;
  tags?: string[];
  isPublished?: boolean;
}) {
  const response = await apiClient.post<{ success: boolean; data: ApiInfographic }>('/infographics', data);
  return response.data.data;
}

// Admin: Update infographic
export async function updateInfographic(id: number, data: Partial<{
  title: string;
  description?: string;
  imageUrls: string[];
  category: string;
  tags?: string[];
  isPublished?: boolean;
}>) {
  const response = await apiClient.put<{ success: boolean; data: ApiInfographic }>(`/infographics/${id}`, data);
  return response.data.data;
}

// Admin: Delete infographic
export async function deleteInfographic(id: number): Promise<boolean> {
  const response = await apiClient.delete<{ success: boolean }>(`/infographics/${id}`);
  return response.data.success;
}

// Backward compatibility: get first image as main image
export function getMainImage(infographic: ApiInfographic): string {
  return infographic.imageUrls[0] ?? '';
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatViewCount(count: number): string {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
  return count.toString();
=======
>>>>>>> main
}