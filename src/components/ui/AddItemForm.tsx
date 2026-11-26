import { useId, useState, type FormEvent } from "react"
import { Plus } from "lucide-react"

type Props = {
  label: string
  placeholder: string
  onAdd: (value: string) => Promise<unknown> | void
}

export const AddItemForm = ({ label, placeholder, onAdd }: Props) => {
  const inputId = useId()
  const [value, setValue] = useState("")
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!value.trim()) return
    setBusy(true)
    try {
      await onAdd(value.trim())
      setValue("")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        className="field"
        placeholder={placeholder}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" className="btn-primary shrink-0" disabled={busy || !value.trim()} aria-label="Afegeix">
        <Plus className="size-4" />
      </button>
    </form>
  )
}
