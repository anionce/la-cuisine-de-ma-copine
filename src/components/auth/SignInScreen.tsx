import { useState } from "react"
import { FullScreenMessage } from "@/components/ui/FullScreenMessage"

type Props = {
  onSignIn: () => Promise<void>
}

export const SignInScreen = ({ onSignIn }: Props) => {
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const handleSignIn = async () => {
    setError(null)
    setBusy(true)
    try {
      await onSignIn()
    } catch {
      setError("No s'ha pogut entrar. Torna-ho a provar.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <FullScreenMessage>
      <div className="space-y-2">
        <h1 className="text-3xl">La cuisine de ma copine</h1>
        <p className="text-muted">El receptari i la llista de la compra que compartiu.</p>
      </div>
      <button type="button" className="btn-primary" onClick={handleSignIn} disabled={busy}>
        Entra amb Google
      </button>
      {error && <p role="alert" className="text-sm text-granate">{error}</p>}
    </FullScreenMessage>
  )
}
