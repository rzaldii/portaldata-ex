<script setup lang="ts">
import type { MetadataKegiatan } from '@/types';

defineProps<{
  kegiatan: MetadataKegiatan;
}>();

function formatValue(val: unknown): string {
  if (val === null || val === undefined) return '-';
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && 'nama' in (val as any)) {
    return (val as any).nama || '-';
  }
  return '-';
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header Section A -->
    <div>
      <div class="flex items-center gap-3">
        <div class="w-1.5 h-6 rounded-full bg-[#e84e20]" />
        <h2 class="text-xl font-semibold tracking-[-0.6px] text-[#303841] dark:text-slate-100">Metadata Kegiatan</h2>
      </div>
      <div class="mt-2 h-0.5 w-full bg-[#e84e20]" />
    </div>

    <!-- Blok 1. Informasi Umum -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white flex items-center justify-between">
        <span>Blok 1. Informasi Umum</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Judul Kegiatan</div>
          <div class="md:col-span-8 text-sm font-semibold text-[#303841] dark:text-slate-100">{{ kegiatan.blok1.judulKegiatan }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Tahun</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok1.tahun }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Jenis Statistik</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok1.jenisStatistik }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Cara Pengumpulan Data</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok1.caraPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Sektor Kegiatan</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok1.sektorKegiatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Identitas Rekomendasi</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok1.identitasRekomendasi }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Instansi Penyelenggara
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{
            formatValue(kegiatan.blok1.instansiPenyelenggara) }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 2. Penanggung Jawab -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 2. Penanggung Jawab</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Eselon 1</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.eselon1 }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Eselon 2</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.eselon2 }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Penanggung Jawab Teknis
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.penanggungJawabTeknis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Jabatan</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.jabatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Alamat</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.alamat }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Telepon</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.telepon }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Faksimile</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.faksimile }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Email</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok2.email }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 3. Perencanaan dan Persiapan -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 3. Perencanaan dan Persiapan</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Latar Belakang</div>
          <div class="md:col-span-8 text-sm leading-relaxed text-[#303841] dark:text-slate-200">{{ kegiatan.blok3.latarBelakang
            }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Tujuan Kegiatan</div>
          <div class="md:col-span-8 text-sm leading-relaxed text-[#303841] dark:text-slate-200">{{ kegiatan.blok3.tujuanKegiatan
            }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Rencana Jadwal Kegiatan
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ formatValue(kegiatan.blok3.rencanaJadwal) }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Variabel Yang Dikumpulkan
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">
            <template v-if="kegiatan.blok3.variabelYangDikumpulkan.length">
              <div v-for="(v, i) in kegiatan.blok3.variabelYangDikumpulkan" :key="i">
                {{ kegiatan.blok3.variabelYangDikumpulkan.length > 1 ? `${i + 1}. ` : '' }}{{ v }}
              </div>
            </template>
            <span v-else>-</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Blok 4. Desain Kegiatan -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 4. Desain Kegiatan</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Frekuensi Penyelenggaraan
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.frekuensiPenyelenggaraan }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Pelaksanaan Kegiatan
            Berulang
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.pelaksanaanKegiatanBerulang }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Tipe Pengumpulan Data</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.tipePengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Cakupan Wilayah</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.cakupanWilayah }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Cakupan Kegiatan</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.cakupanKegiatan }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Metode Pengumpulan Data
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.metodePengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Sarana Pengumpulan Data
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.saranaPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Unit Pengumpulan Data</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok4.unitPengumpulanData }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 5. Pengumpulan Data -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 5. Pengumpulan Data</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Uji Coba/Pilot Survey</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.ujiCobaSurvey }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Metode Pemeriksaan Kualitas
            Pengumpulan Data</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.metodePemeriksaanKualitas }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Penyesuaian Non-respon
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.penyesuaianNonRespon }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Petugas Pengumpulan Data
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.petugasPengumpulanData }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Persyaratan Pendidikan
            Terendah
            Petugas</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.persyaratanPendidikanTerendah
            }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Jumlah Petugas</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ formatValue(kegiatan.blok5.jumlahPetugas) }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Pelatihan Petugas</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok5.pelatihanPetugas }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 6. Pengolahan dan Analisis -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 6. Pengolahan dan Analisis</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Tahapan Pengolahan Data
          </div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ formatValue(kegiatan.blok6.tahapanPengolahan)
          }}
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Metode Analisis</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok6.metodeAnalisis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Unit Analisis</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok6.unitAnalisis }}</div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Tingkat Penyajian</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok6.tingkatPenyajian }}</div>
        </div>
      </div>
    </div>

    <!-- Blok 7. Diseminasi Hasil -->
    <div class="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white dark:border-[#30363d] dark:bg-[#161b22]">
      <div class="bg-[#4e9090] px-6 py-3.5 text-lg font-bold tracking-[0.45px] text-white">
        <span>Blok 7. Diseminasi Hasil</span>
      </div>
      <div class="divide-y divide-[#e2e8f0] text-sm dark:divide-[#30363d]">
        <div class="grid grid-cols-1 md:grid-cols-12 px-6 py-4">
          <div class="md:col-span-4 text-sm text-[#303841] dark:text-slate-300">Produk Data</div>
          <div class="md:col-span-8 text-sm text-[#303841] dark:text-slate-200">{{ kegiatan.blok7.produkData }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
