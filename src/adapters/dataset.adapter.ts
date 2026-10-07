import type { Dataset } from '@/types';
import type { ApiDataset } from '@/api/dataset.api';

export function mapDataset(item: ApiDataset, totalRows?: number): Dataset {
  return {
    id: String(item.id),

    slug: item.slug,

    title: item.judul,

    summary: `Dataset tahun ${item.tahun}`,

    description: item.judul,

    categoryId: '',

    agencyId: '',

    sumberData: item.sumberData,

    releaseDate: `${item.tahun}-01-01`,

    updatedAt: `${item.tahun}-01-01`,

    frequency: 'Tahunan',

    availableYears: [Number(item.tahun)],

    isDemo: false,

    summaryStatistics: [
      {
        label: 'ID',
        value: item.id,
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

      bidangUrusan: '',

      frekuensi: 'Tahunan',
    },

    columns: [],

    chartConfig: {
      type: 'bar',
    },
  };
}
