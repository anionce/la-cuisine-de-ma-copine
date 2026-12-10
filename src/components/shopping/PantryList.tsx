import { PantryRow } from "@/components/shopping/PantryRow"
import { AddItemForm } from "@/components/ui/AddItemForm"
import { useKitchen } from "@/hooks/useKitchen"
import { addPantryItem } from "@/lib/shoppingActions"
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
        <p className="text-sm text-muted">Quan se'n gasti un, el marquem per no quedar-nos sense.</p>
      </div>
      {canEdit && (
        <AddItemForm label="Afegeix un producte habitual" placeholder="Fines Fontaneda, llenties, mantega…" onAdd={(name) => addPantryItem(repository, name)} />
      )}
      {items.length > 0 && (
        <ul className="card divide-y divide-line">
          {items.map((item) => (
            <PantryRow key={item.id} item={item} shopping={shopping} />
          ))}
        </ul>
      )}
    </section>
  )
}
