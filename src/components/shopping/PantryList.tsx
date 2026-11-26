import { Trash2 } from "lucide-react"
import { AddItemForm } from "@/components/ui/AddItemForm"
import { useKitchen } from "@/hooks/useKitchen"
import { addPantryItem, markRunningLow, removePantryItem } from "@/lib/shoppingActions"
import { useKitchenStore } from "@/store/useKitchenStore"

export const PantryList = () => {
  const { repository, canEdit } = useKitchen()
  const pantry = useKitchenStore((state) => state.pantry)
  const shopping = useKitchenStore((state) => state.shopping)
  const items = pantry.toSorted((a, b) => a.name.localeCompare(b.name, "ca"))

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-xl">Productes habituals</h2>
        <p className="text-sm text-muted">Quan se n'acabi algun, toca «S'acaba» i anirà a la llista.</p>
      </div>
      {canEdit && (
        <AddItemForm label="Afegeix un producte habitual" placeholder="Oli, cafè, arròs…" onAdd={(name) => addPantryItem(repository, name)} />
      )}
      {items.length > 0 && (
        <ul className="card divide-y divide-line">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-4 py-2">
              <span className="flex-1">{item.name}</span>
              {item.runningLow ? (
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-sage">A la llista</span>
              ) : (
                canEdit && (
                  <button type="button" className="chip" onClick={() => markRunningLow(repository, item, shopping)}>
                    S'acaba
                  </button>
                )
              )}
              {canEdit && (
                <button
                  type="button"
                  className="btn-icon"
                  aria-label={`Treu ${item.name} dels habituals`}
                  onClick={() => removePantryItem(repository, item)}
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
