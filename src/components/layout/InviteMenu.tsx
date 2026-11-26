import { useState } from "react"
import { UserPlus } from "lucide-react"
import { useKitchen } from "@/hooks/useKitchen"

const COPIED_FEEDBACK_MS = 2000

export const InviteMenu = () => {
  const { inviteCode, signOut, canEdit, switchKitchen } = useKitchen()
  const [copied, setCopied] = useState(false)

  if (!inviteCode) return null

  const handleCopy = async () => {
    await navigator.clipboard.writeText(inviteCode)
    setCopied(true)
    window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS)
  }

  return (
    <details className="relative">
      <summary className="btn-icon cursor-pointer list-none" aria-label="Convida a la cuina">
        <UserPlus className="size-5" />
      </summary>
      <div className="card absolute right-0 z-20 mt-2 w-64 space-y-3 p-4 text-sm">
        <p>{canEdit ? "Passa aquest codi perquè entrin a la vostra cuina:" : "Codi de la cuina que estàs mirant:"}</p>
        <code className="block break-all rounded-xl bg-cream px-3 py-2 font-bold text-granate">{inviteCode}</code>
        <button type="button" className="btn-primary w-full" onClick={handleCopy}>
          {copied ? "Copiat!" : "Copia el codi"}
        </button>
        {switchKitchen && (
          <button type="button" className="btn-ghost w-full" onClick={switchKitchen}>
            Canvia de cuina
          </button>
        )}
        {signOut && (
          <button type="button" className="btn-ghost w-full" onClick={signOut}>
            Surt
          </button>
        )}
      </div>
    </details>
  )
}
