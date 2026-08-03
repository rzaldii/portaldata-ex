import type { ColumnDef } from '@/types'

export function useDownload() {
  function downloadCSV(rows: Record<string, string | number>[], columns: ColumnDef[], filename: string) {
    const header = columns.map((c) => c.label).join(',')
    const body = rows
      .map((row) =>
        columns
          .map((c) => {
            const val = row[c.key]
            if (typeof val === 'string' && val.includes(',')) return `"${val}"`
            return val
          })
          .join(',')
      )
      .join('\n')

    const csv = `${header}\n${body}`
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' })
    triggerDownload(blob, `${filename}.csv`)
  }

  async function downloadExcel(rows: Record<string, string | number>[], columns: ColumnDef[], filename: string) {
    const XLSX = await import('xlsx')
    const data = rows.map((row) => {
      const obj: Record<string, string | number> = {}
      for (const col of columns) {
        obj[col.label] = row[col.key]
      }
      return obj
    })
    const ws = XLSX.utils.json_to_sheet(data)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Data')
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' })
    const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' })
    triggerDownload(blob, `${filename}.xlsx`)
  }

  async function downloadMetadataPDF(metadata: Record<string, string>, title: string) {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF()

    doc.setFontSize(16)
    doc.text(title, 20, 20)

    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text('Data Demonstrasi — Bukan data resmi', 20, 28)

    doc.setTextColor(0)
    doc.setFontSize(11)

    let y = 40
    const entries = Object.entries(metadata)
    for (const [key, value] of entries) {
      if (y > 270) {
        doc.addPage()
        y = 20
      }
      doc.setFont('helvetica', 'bold')
      doc.text(key, 20, y)
      doc.setFont('helvetica', 'normal')
      const lines = doc.splitTextToSize(String(value), 150)
      doc.text(lines, 60, y)
      y += Math.max(lines.length * 6, 8) + 2
    }

    doc.save(`${title.replace(/\s+/g, '_')}_Metadata.pdf`)
  }

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return { downloadCSV, downloadExcel, downloadMetadataPDF }
}
