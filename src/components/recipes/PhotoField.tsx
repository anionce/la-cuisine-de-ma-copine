import { useState, type ChangeEvent } from "react"
import { ImagePlus, X } from "lucide-react"
import { photoToDataUrl } from "@/lib/media"

type Props = {
  photo: string | null
  onChange: (photo: string | null) => void
}

export const PhotoField = ({ photo, onChange }: Props) => {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (!file) return
    setError(null)
    setBusy(true)
    try {
      onChange(await photoToDataUrl(file))
    } catch {
      setError("No s'ha pogut carregar la foto. Prova amb una altra.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <span className="field-label">Foto</span>
      {photo ? (
        <div className="relative">
          <img src={photo} alt="Foto de la recepta" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <button
            type="button"
            className="btn-icon absolute right-2 top-2 bg-paper/90"
            aria-label="Treu la foto"
            onClick={() => onChange(null)}
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <label className="flex h-32 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-line bg-paper text-sm font-semibold text-muted transition hover:border-granate hover:text-granate">
          <ImagePlus className="size-7" aria-hidden="true" />
          {busy ? "Preparant la foto…" : "Afegeix una foto"}
          <input type="file" accept="image/*" className="sr-only" onChange={handleFile} disabled={busy} />
        </label>
      )}
      {error && <p role="alert" className="mt-1 text-sm text-granate">{error}</p>}
    </div>
  )
}
