import { useState } from "react"
import { ShoppingBasket } from "lucide-react"
import { useKitchen } from "@/hooks/useKitchen"
import { addShoppingItems } from "@/lib/shoppingActions"
import { useKitchenStore } from "@/store/useKitchenStore"

type Props = {
  ingredients: string[]
}

export const IngredientsCard = ({ ingredients }: Props) => {
  const { repository, canEdit } = useKitchen()
  const shopping = useKitchenStore((state) => state.shopping)
  const [notice, setNotice] = useState<string | null>(null)

  const handleAddToShopping = async () => {
    try {
      const added = await addShoppingItems(repository, ingredients, shopping)
      setNotice(added > 0 ? `Afegits ${added} ingredients a la llista` : "Ja ho teniu tot a la llista")
    } catch {
      setNotice("No s'han pogut afegir els ingredients.")
    }
  }

  return (
    <section className="card space-y-3 p-4">
      <h2 className="text-lg">Ingredients</h2>
      <ul className="list-inside list-disc space-y-1 marker:text-mustard">
        {ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
      {canEdit && (
        <button type="button" className="btn-ghost" onClick={handleAddToShopping}>
          <ShoppingBasket className="size-4" aria-hidden="true" />
          Afegeix-los a la llista
        </button>
      )}
      {notice && <p role="status" className="text-sm text-sage">{notice}</p>}
    </section>
  )
}
