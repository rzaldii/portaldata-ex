import type { Dataset } from '@/types';
import type { ApiDataset } from '@/api/dataset.api';
import { categories } from '@/data/categories';

export function mapDataset(item: ApiDataset, totalRows?: number): Dataset {
  let catSlug = '';
  let catName = '';

  if (typeof item.kategori === 'object' && item.kategori !== null) {
    catSlug = item.kategori.slug;
    catName = item.kategori.nama;
  } else if (typeof item.kategori === 'string') {
    catName = item.kategori;
    const catStr: string = item.kategori;
    const found = categories.find(c => c.name.toLowerCase() === catStr.toLowerCase() || c.slug === catStr.toLowerCase());
    catSlug = found ? found.slug : catStr.toLowerCase().replace(/\s+/g, '-');
  } else if (item.kategoriId) {
    const found = categories.find(c => c.id === String(item.kategoriId));
    if (found) {
      catSlug = found.slug;
      catName = found.name;
    }
  }

  if (!catName) {
    catName = 'Umum';
    catSlug = 'umum';
  }

  return {
    id: String(item.id),

    slug: item.slug,

    title: item.judul,

    summary: `Dataset tahun ${item.tahun}`,

    description: item.judul,

    categoryId: catSlug,
    categoryName: catName,

    agencyId: '',

    sumberData: item.sumberData,

    releaseDate: item.createdAt ?? `${item.tahun}-01-01`,

    updatedAt: item.updatedAt ?? item.createdAt ?? `${item.tahun}-01-01`,

    frequency: 'Tahunan',

    availableYears: [Number(item.tahun)],

    isDemo: false,

    summaryStatistics: [
      {
        label: 'Kategori',
        value: catName,
      },

      {
        label: 'Sumber Data',
        value: item.sumberData,
      },

      {
        label: 'Tahun',
        value: item.tahun,
      },

      {
        label: 'Total Data',
        value: typeof totalRows === 'number' ? totalRows.toLocaleString('id-ID') : 0,
      },
    ],

    metadata: {
      kode: '',

      nama: item.judul,

      ukuran: '',

      satuan: '',

      produsenData: item.sumberData,

      bidangUrusan: catName,

      frekuensi: 'Tahunan',
    },

    columns: [],

    chartConfig: {
      type: 'bar',
    },
  };
}
