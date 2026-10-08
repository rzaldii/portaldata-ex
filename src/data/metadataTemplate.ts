import type { FullMetadata, MetadataKegiatan, MetadataVariabelItem, MetadataIndikatorItem } from '@/types';

export function getMetadataTemplate(title: string, year: number | string): FullMetadata {
  const defaultYear = year ? String(year) : '-';
  const defaultTitle = title || '-';

  const kegiatan: MetadataKegiatan = {
    blok1: {
      judulKegiatan: defaultTitle,
      tahun: defaultYear,
      jenisStatistik: '-',
      caraPengumpulanData: '-',
      sektorKegiatan: '-',
      identitasRekomendasi: '-',
      instansiPenyelenggara: '-',
    },
    blok2: {
      eselon1: '-',
      eselon2: '-',
      penanggungJawabTeknis: '-',
      jabatan: '-',
      alamat: '-',
      telepon: '-',
      faksimile: '-',
      email: '-',
    },
    blok3: {
      latarBelakang: '-',
      tujuanKegiatan: '-',
      rencanaJadwal: '-',
      variabelYangDikumpulkan: ['-'],
    },
    blok4: {
      frekuensiPenyelenggaraan: '-',
      pelaksanaanKegiatanBerulang: '-',
      tipePengumpulanData: '-',
      cakupanWilayah: '-',
      cakupanKegiatan: '-',
      metodePengumpulanData: '-',
      saranaPengumpulanData: '-',
      unitPengumpulanData: '-',
    },
    blok5: {
      ujiCobaSurvey: '-',
      metodePemeriksaanKualitas: '-',
      penyesuaianNonRespon: '-',
      petugasPengumpulanData: '-',
      persyaratanPendidikanTerendah: '-',
      jumlahPetugas: '-',
      pelatihanPetugas: '-',
    },
    blok6: {
      tahapanPengolahan: '-',
      metodeAnalisis: '-',
      unitAnalisis: '-',
      tingkatPenyajian: '-',
    },
    blok7: {
      produkData: '-',
    },
  };

  const createEmptyVariabel = (index: number): MetadataVariabelItem => ({
    id: index,
    namaVariabel: '-',
    aliasKode: '-',
    definisi: '-',
    konsep: '-',
    referensi: '-',
    periode: '-',
    ukuran: '-',
    satuan: '-',
    tipeData: '-',
    klasifikasiIsian: '-',
    pertanyaan: '-',
    aturanValidasi: '-',
    aksesUmum: '-',
  });

  const createEmptyIndikator = (index: number): MetadataIndikatorItem => ({
    id: index,
    namaIndikator: '-',
    aliasKode: '-',
    definisi: '-',
    konsep: '-',
    interpretasi: '-',
    metodeRumus: '-',
    ukuran: '-',
    satuan: '-',
    klasifikasiPenyajian: '-',
    indikatorKomposit: '-',
    levelEstimasi: '-',
    aksesUmum: '-',
  });

  const variabel: MetadataVariabelItem[] = Array.from({ length: 5 }, (_, i) => createEmptyVariabel(i + 1));
  const indikator: MetadataIndikatorItem[] = Array.from({ length: 6 }, (_, i) => createEmptyIndikator(i + 1));

  return {
    kegiatan,
    variabel,
    indikator,
  };
}
