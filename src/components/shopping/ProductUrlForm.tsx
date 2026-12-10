import { useId, useState, type FormEvent } from "react"
import { normalizeSourceUrl } from "@/lib/sourceUrl"

type Props = {
  productName: string
  productUrl: string | null
  onSave: (productUrl: string | null) => Promise<void>
  onClose: () => void
}

export const ProductUrlForm = ({ productName, productUrl, onSave, onClose }: Props) => {
  const inputId = useId()
  const [text, setText] = useState(productUrl ?? "")
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const save = async (value: string | null) => {
    setBusy(true)
    try {
      await onSave(value)
      onClose()
    } catch {
      setError("No s'ha pogut desar l'enllaç.")
    } finally {
      setBusy(false)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const url = normalizeSourceUrl(text)
    if (text.trim() && !url) {
      setError("Això no sembla una adreça web")
      return
    }
    void save(url)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2 bg-cream/60 px-4 py-3" noValidate>
      <label className="block text-xs font-semibold text-muted" htmlFor={inputId}>
        Enllaç del producte de {productName} a Bonpreu
      </label>
      <input
        id={inputId}
        autoFocus
        className="field"
        inputMode="url"
        autoComplete="off"
        placeholder="https://www.compraonline.bonpreuesclat.cat/products/…"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {error && <p role="alert" className="text-xs font-semibold text-granate">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="btn-primary" disabled={busy}>
          Desa l'enllaç
        </button>
        {productUrl && (
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => void save(null)}>
            Treu l'enllaç
          </button>
        )}
        <button type="button" className="btn-ghost" onClick={onClose}>
          Cancel·la
        </button>
      </div>
    </form>
  )
}
