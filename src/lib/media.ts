export const MAX_VOICE_NOTE_SECONDS = 90
export const VOICE_NOTE_BITS_PER_SECOND = 48_000
const MAX_STORED_MEDIA_CHARS = 900_000
const PHOTO_MAX_SIDE = 900
const PHOTO_QUALITY = 0.78
const SECONDS_PER_MINUTE = 60

export const formatDuration = (totalSeconds: number) => {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE)
  return `${minutes}:${String(seconds % SECONDS_PER_MINUTE).padStart(2, "0")}`
}

export const fitsInStorage = (dataUrl: string) => dataUrl.length <= MAX_STORED_MEDIA_CHARS

export const blobToDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error("No s'ha pogut llegir el fitxer"))
    reader.readAsDataURL(blob)
  })

export const scaledSize = (width: number, height: number, maxSide: number) => {
  const scale = Math.min(1, maxSide / Math.max(width, height))
  return { width: Math.round(width * scale), height: Math.round(height * scale) }
}

export const photoToDataUrl = async (file: File) => {
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement("canvas")
  Object.assign(canvas, scaledSize(bitmap.width, bitmap.height, PHOTO_MAX_SIDE))
  const context = canvas.getContext("2d")
  if (!context) throw new Error("Canvas no disponible")
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return canvas.toDataURL("image/jpeg", PHOTO_QUALITY)
}

const FULL_PERCENT = 100

export const progressPercent = (current: number, duration: number) =>
  Number.isFinite(duration) && duration > 0 ? Math.min(FULL_PERCENT, (current / duration) * FULL_PERCENT) : 0
