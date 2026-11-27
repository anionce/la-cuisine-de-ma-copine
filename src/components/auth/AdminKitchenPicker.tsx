import { useEffect, useState } from "react"
import type { Firestore } from "firebase/firestore"
import { FullScreenMessage } from "@/components/ui/FullScreenMessage"
import { listKitchens, type KitchenSummary } from "@/lib/kitchen"

type Props = {
  db: Firestore
  ownKitchenId: string | null
  onPick: (kitchenId: string) => void
  onSignOut: () => void
}

const dateFormat = new Intl.DateTimeFormat("ca", { dateStyle: "medium" })

export const AdminKitchenPicker = ({ db, ownKitchenId, onPick, onSignOut }: Props) => {
  const [kitchens, setKitchens] = useState<KitchenSummary[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    listKitchens(db)
      .then((list) => active && setKitchens(list))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [db])

  return (
    <FullScreenMessage>
      <div className="space-y-2">
        <h1 className="text-2xl">Mode administradora</h1>
        <p className="text-muted">Tria quina cuina vols mirar. Les dels altres només les podràs veure, no canviar res.</p>
      </div>
      {failed && <p role="alert" className="text-sm text-granate">No s'han pogut carregar les cuines.</p>}
      {!kitchens && !failed && <p className="text-muted">Carregant cuines…</p>}
      {kitchens?.length === 0 && <p className="text-muted">Encara no s'ha creat cap cuina.</p>}
      {kitchens && kitchens.length > 0 && (
        <ul className="w-full space-y-2">
          {kitchens.map((kitchen) => (
            <li key={kitchen.id}>
              <button type="button" className="card w-full p-4 text-left transition hover:border-granate" onClick={() => onPick(kitchen.id)}>
                <span className="block font-bold text-granate">
                  {kitchen.id === ownKitchenId ? "La teva cuina" : `Cuina ${kitchen.id.slice(0, 6)}`}
                </span>
                <span className="text-sm text-muted">
                  {kitchen.memberCount} {kitchen.memberCount === 1 ? "membre" : "membres"} · creada el {dateFormat.format(kitchen.createdAt)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" className="text-sm text-muted underline" onClick={onSignOut}>
        Surt
      </button>
    </FullScreenMessage>
  )
}
