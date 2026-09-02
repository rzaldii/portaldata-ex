import type { MetadataItem } from '@/types';

export function mapMetadata(raw: any): MetadataItem {
  return {
    kode: String(raw.dataset.id),

    nama: raw.dataset.judul,

    ukuran: raw.indikator.map((i: any) => i.nama).join(', '),

    satuan: raw.indikator.map((i: any) => i.satuan).join(', '),

    produsenData: raw.dataset.sumberData,

    bidangUrusan: raw.dataset.opd,

    frekuensi: 'Tahunan',
  };
}
