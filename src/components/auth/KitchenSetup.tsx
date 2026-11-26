import { useState, type FormEvent } from "react"
import { FullScreenMessage } from "@/components/ui/FullScreenMessage"

type Props = {
  busy: boolean
  error: string | null
  onCreate: () => void
  onJoin: (code: string) => void
  onSignOut: () => void
}

export const KitchenSetup = ({ busy, error, onCreate, onJoin, onSignOut }: Props) => {
  const [code, setCode] = useState("")

  const handleJoin = (event: FormEvent) => {
    event.preventDefault()
    onJoin(code)
  }

  return (
    <FullScreenMessage>
      <div className="space-y-2">
        <h1 className="text-2xl">Benvinguda a la cuina!</h1>
        <p className="text-muted">
          Si t'han passat un codi, enganxa'l aquí. Si no, crea una cuina nova i comparteix-ne el codi.
        </p>
      </div>
      <form onSubmit={handleJoin} className="w-full space-y-2 text-left">
        <label className="field-label" htmlFor="kitchen-code">
          Codi d'invitació
        </label>
        <input id="kitchen-code" className="field" value={code} onChange={(event) => setCode(event.target.value)} />
        <button type="submit" className="btn-primary w-full" disabled={busy || !code.trim()}>
          Entra a la cuina
        </button>
      </form>
      <button type="button" className="btn-ghost w-full" onClick={onCreate} disabled={busy}>
        Crea una cuina nova
      </button>
      {error && <p role="alert" className="text-sm text-granate">{error}</p>}
      <button type="button" className="text-sm text-muted underline" onClick={onSignOut}>
        Surt
      </button>
    </FullScreenMessage>
  )
}
