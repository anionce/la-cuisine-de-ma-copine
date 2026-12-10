import { Trash2 } from "lucide-react"
import { BonpreuLink } from "@/components/shopping/BonpreuLink"
import { AddItemForm } from "@/components/ui/AddItemForm"
import { EmptyState } from "@/components/ui/EmptyState"
import { useKitchen } from "@/hooks/useKitchen"
import { boughtItems, productUrlFor, sortShoppingItems } from "@/lib/shopping"
import { addShoppingItems, clearBoughtItems, removeShoppingItem, toggleShoppingItem } from "@/lib/shoppingActions"
import { useKitchenStore } from "@/store/useKitchenStore"

export const ShoppingList = () => {
  const { repository, canEdit } = useKitchen()
  const shopping = useKitchenStore((state) => state.shopping)
  const pantry = useKitchenStore((state) => state.pantry)
  const items = sortShoppingItems(shopping)
  const hasBought = boughtItems(shopping).length > 0

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl">Llista de la compra</h2>
        {canEdit && hasBought && (
          <button type="button" className="text-sm font-semibold text-muted underline" onClick={() => clearBoughtItems(repository, shopping)}>
            Esborra els comprats
          </button>
        )}
      </div>
      {canEdit && (
        <AddItemForm
          label="Afegeix a la llista"
          placeholder="Ous, Brie, iogurs…"
          onAdd={(name) => addShoppingItems(repository, [name], shopping)}
        />
      )}
      {items.length === 0 ? (
        <EmptyState title="No ens cal res, visca!" />
      ) : (
        <ul className="card divide-y divide-line">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-4 py-2">
              <label className="flex flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="size-5 accent-granate"
                  checked={item.done}
                  disabled={!canEdit}
                  onChange={() => toggleShoppingItem(repository, item, pantry)}
                />
                <span className={item.done ? "text-muted line-through" : ""}>{item.name}</span>
              </label>
              <BonpreuLink productName={item.name} productUrl={productUrlFor(item, pantry)} />
              {canEdit && (
                <button
                  type="button"
                  className="btn-icon"
                  aria-label={`Treu ${item.name} de la llista`}
                  onClick={() => removeShoppingItem(repository, item)}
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
