const MAX_OUTPUT_BYTES = 4 * 1024 * 1024
const MAX_DIMENSION = 2560

function canvasBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Gambar tidak dapat dikompresi.')), 'image/webp', quality)
  })
}

export async function compressImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file)
  try {
    let scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const canvas = document.createElement('canvas')
      canvas.width = Math.max(1, Math.round(bitmap.width * scale))
      canvas.height = Math.max(1, Math.round(bitmap.height * scale))
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Browser tidak dapat memproses gambar ini.')
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)

      for (const quality of [0.84, 0.74, 0.64, 0.54]) {
        const blob = await canvasBlob(canvas, quality)
        if (blob.size <= MAX_OUTPUT_BYTES) {
          const baseName = file.name.replace(/\.[^.]+$/, '') || 'infografis'
          return new File([blob], `${baseName}.webp`, { type: 'image/webp', lastModified: Date.now() })
        }
      }
      scale *= 0.78
    }
    throw new Error('Gambar tetap lebih dari 4 MB setelah dikompresi. Pilih gambar dengan resolusi lebih kecil.')
  } finally {
    bitmap.close()
  }
}

export const compressInfographicImage = compressImage
