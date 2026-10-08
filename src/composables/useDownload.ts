import type { ColumnDef, FullMetadata } from '@/types';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export function useDownload() {
  function downloadCSV(rows: Record<string, string | number>[], columns: ColumnDef[], filename: string) {
    const header = columns.map((c) => c.label).join(',');
    const body = rows
      .map((row) =>
        columns
          .map((c) => {
            const val = row[c.key];
            if (typeof val === 'string' && val.includes(',')) return `"${val}"`;
            return val;
          })
          .join(',')
      )
      .join('\n');

    const csv = `${header}\n${body}`;
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, `${filename}.csv`);
  }

  async function downloadExcel(rows: Record<string, string | number>[], columns: ColumnDef[], filename: string) {
    const XLSX = await import('xlsx');
    const data = rows.map((row) => {
      const obj: Record<string, string | number> = {};
      for (const col of columns) {
        obj[col.label] = row[col.key];
      }
      return obj;
    });
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Data');
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    triggerDownload(blob, `${filename}.xlsx`);
  }

  async function downloadMetadataPDF(metadata: Record<string, string>, title: string) {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(title, 20, 20);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text('Data Demonstrasi — Bukan data resmi', 20, 28);

    doc.setTextColor(0);
    doc.setFontSize(11);

    let y = 40;
    const entries = Object.entries(metadata);
    for (const [key, value] of entries) {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.text(key, 20, y);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(String(value), 150);
      doc.text(lines, 60, y);
      y += Math.max(lines.length * 6, 8) + 2;
    }

    doc.save(`${title.replace(/\s+/g, '_')}_Metadata.pdf`);
  }

  function downloadFullMetadataPDF(metadata: FullMetadata, title: string) {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const maroonColor: [number, number, number] = [155, 28, 60];

    // Judul Dokumen (Halaman 1)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(17, 24, 39);
    const titleLines = doc.splitTextToSize(title, 160);
    doc.text(titleLines, 105, 20, { align: 'center' });

    let currentY = 20 + titleLines.length * 7 + 6;

    function renderSectionTitle(sectionText: string) {
      if (currentY > 260) {
        doc.addPage();
        currentY = 20;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(17, 24, 39);
      doc.text(sectionText, 15, currentY);
      currentY += 6;
    }

    function renderBlockTable(headerTitle: string, rows: [string, string][]) {
      if (currentY > 265) {
        doc.addPage();
        currentY = 20;
      }

      autoTable(doc, {
        startY: currentY,
        margin: { left: 15, right: 15, top: 15, bottom: 15 },
        theme: 'plain',
        tableLineColor: [209, 213, 219],
        tableLineWidth: 0.2,
        styles: {
          font: 'helvetica',
          fontSize: 9,
          lineColor: [209, 213, 219],
          lineWidth: 0.2,
          cellPadding: { top: 2.2, right: 3, bottom: 2.2, left: 3 },
          overflow: 'linebreak',
          valign: 'top',
        },
        columnStyles: {
          0: { cellWidth: 60, fontStyle: 'bold', textColor: [31, 41, 55] },
          1: { cellWidth: 120, textColor: [17, 24, 39] },
        },
        body: [
          [
            {
              content: headerTitle,
              colSpan: 2,
              styles: {
                fillColor: maroonColor,
                textColor: [255, 255, 255],
                fontStyle: 'bold',
                halign: 'left',
                cellPadding: { top: 3.2, bottom: 3.2, left: 3 },
              },
            },
          ],
          ...rows,
        ],
        pageBreak: 'auto',
        rowPageBreak: 'avoid',
      });

      const lastTable = (doc as any).lastAutoTable;
      currentY = lastTable ? lastTable.finalY + 6 : currentY + 10;
    }

    // A. Metadata Kegiatan
    renderSectionTitle('A. Metadata kegiatan');

    const k = metadata.kegiatan;

    renderBlockTable('Blok 1. Informasi Umum', [
      ['Judul Kegiatan', k.blok1.judulKegiatan],
      ['Tahun', String(k.blok1.tahun)],
      ['Jenis Statistik', k.blok1.jenisStatistik],
      ['Cara Pengumpulan Data', k.blok1.caraPengumpulanData],
      ['Sektor Kegiatan', k.blok1.sektorKegiatan],
      ['Identitas Rekomendasi', k.blok1.identitasRekomendasi],
      [
        'Instansi Penyelenggara',
        typeof k.blok1.instansiPenyelenggara === 'string'
          ? k.blok1.instansiPenyelenggara
          : (k.blok1.instansiPenyelenggara?.nama || '-'),
      ],
    ]);

    renderBlockTable('Blok 2. Penanggung Jawab', [
      ['Eselon 1', k.blok2.eselon1],
      ['Eselon 2', k.blok2.eselon2],
      ['Penanggung Jawab Teknis', k.blok2.penanggungJawabTeknis],
      ['Jabatan', k.blok2.jabatan],
      ['Alamat', k.blok2.alamat],
      ['Telepon', k.blok2.telepon],
      ['Faksimile', k.blok2.faksimile],
      ['Email', k.blok2.email],
    ]);

    const jadwalText = typeof k.blok3.rencanaJadwal === 'string'
      ? k.blok3.rencanaJadwal
      : '-';

    const variabelListText = k.blok3.variabelYangDikumpulkan.length
      ? k.blok3.variabelYangDikumpulkan.map((v, idx) => (k.blok3.variabelYangDikumpulkan.length > 1 ? `${idx + 1}. ${v}` : v)).join('\n')
      : '-';

    renderBlockTable('Blok 3. Perencanaan dan Persiapan', [
      ['Latar Belakang', k.blok3.latarBelakang],
      ['Tujuan Kegiatan', k.blok3.tujuanKegiatan],
      ['Rencana Jadwal kegiatan', jadwalText],
      ['Variabel Yang Dikumpulkan', variabelListText],
    ]);

    renderBlockTable('Blok 4. Desain Kegiatan', [
      ['Frekuensi Penyelenggaraan', k.blok4.frekuensiPenyelenggaraan],
      ['Pelaksanaan Kegiatan Berulang', k.blok4.pelaksanaanKegiatanBerulang],
      ['Tipe Pengumpulan Data', k.blok4.tipePengumpulanData],
      ['Cakupan Wilayah', k.blok4.cakupanWilayah],
      ['Cakupan Kegiatan', k.blok4.cakupanKegiatan],
      ['Metode pengumpulan Data', k.blok4.metodePengumpulanData],
      ['Sarana Pengumpulan Data', k.blok4.saranaPengumpulanData],
      ['Unit Pengumpulan Data', k.blok4.unitPengumpulanData],
    ]);

    const petugasText = typeof k.blok5.jumlahPetugas === 'string'
      ? k.blok5.jumlahPetugas
      : '-';

    renderBlockTable('Blok 5. Pengumpulan Data', [
      ['Uji Coba/Pilot Survey', k.blok5.ujiCobaSurvey],
      ['Metode Pemeriksaan Kualitas Pengumpulan Data', k.blok5.metodePemeriksaanKualitas],
      ['Penyesuaian Non respon', k.blok5.penyesuaianNonRespon],
      ['Petugas Pengumpulan Data', k.blok5.petugasPengumpulanData],
      ['Persyaratan Pendidikan Terendah Petugas Pengumpulan Data', k.blok5.persyaratanPendidikanTerendah],
      ['Jumlah Petugas', petugasText],
      ['Pelatihan Petugas', k.blok5.pelatihanPetugas],
    ]);

    const tahapanText = typeof k.blok6.tahapanPengolahan === 'string'
      ? k.blok6.tahapanPengolahan
      : '-';

    renderBlockTable('Blok 6. Pengolahan dan Analisis', [
      ['Tahapan Pengolahan data', tahapanText],
      ['Metode Analisis', k.blok6.metodeAnalisis],
      ['Unit Analisis', k.blok6.unitAnalisis],
      ['Tingkat Penyajian', k.blok6.tingkatPenyajian],
    ]);

    renderBlockTable('Blok 7. Diseminasi Hasil', [
      ['Produk Data', k.blok7.produkData],
    ]);

    // B. Metadata Variabel
    renderSectionTitle('B. Metadata Variabel');
    for (let i = 0; i < metadata.variabel.length; i++) {
      const v = metadata.variabel[i];
      renderBlockTable(`Variabel ${i + 1}`, [
        ['Nama Variabel', v.namaVariabel],
        ['Alias / Kode', v.aliasKode],
        ['Definisi', v.definisi],
        ['Konsep', v.konsep],
        ['Referensi', v.referensi],
        ['Periode', v.periode],
        ['Ukuran', v.ukuran],
        ['Satuan', v.satuan],
        ['Tipe Data', v.tipeData],
        ['Klasifikasi isian', v.klasifikasiIsian],
        ['Pertanyaan', v.pertanyaan],
        ['Aturan Validasi', v.aturanValidasi],
        ['Akses Umum', v.aksesUmum],
      ]);
    }

    // C. Metadata Indikator
    renderSectionTitle('C. Metadata Indikator');
    for (let i = 0; i < metadata.indikator.length; i++) {
      const ind = metadata.indikator[i];
      renderBlockTable(`Indikator ${i + 1}`, [
        ['Nama Indikator', ind.namaIndikator],
        ['Alias / Kode', ind.aliasKode],
        ['Definisi', ind.definisi],
        ['Konsep', ind.konsep],
        ['Interpretasi', ind.interpretasi],
        ['Metode/Rumus Perhitungan', ind.metodeRumus],
        ['Ukuran', ind.ukuran],
        ['Satuan', ind.satuan],
        ['Klasifikasi Penyajian', ind.klasifikasiPenyajian],
        ['Indikator Komposit', ind.indikatorKomposit],
        ['Level Estimasi', ind.levelEstimasi],
        ['Akses Umum', ind.aksesUmum],
      ]);
    }

    doc.save(`${title.replace(/\s+/g, '_')}_Metadata.pdf`);
  }

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return { downloadCSV, downloadExcel, downloadMetadataPDF, downloadFullMetadataPDF };
}
