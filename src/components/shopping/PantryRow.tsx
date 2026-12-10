import { useState } from "react"
import { Link2, Trash2 } from "lucide-react"
import { BonpreuLink } from "@/components/shopping/BonpreuLink"
import { ProductUrlForm } from "@/components/shopping/ProductUrlForm"
import { useKitchen } from "@/hooks/useKitchen"
import { markRunningLow, removePantryItem, setProductUrl } from "@/lib/shoppingActions"
import type { PantryItem, ShoppingItem } from "@/lib/types"

type Props = {
  item: PantryItem
  shopping: ShoppingItem[]
}

export const PantryRow = ({ item, shopping }: Props) => {
  const { repository, canEdit } = useKitchen()
  const [editingUrl, setEditingUrl] = useState(false)
  const productUrl = item.productUrl ?? null

  return (
    <li>
      <div className="flex items-center gap-2 px-4 py-2">
        <span className="flex-1">{item.name}</span>
        {item.runningLow ? (
          <span className="rounded-full bg-cream px-3 py-1 text-xs font-bold text-sage">A la llistetti</span>
        ) : (
          canEdit && (
            <button type="button" className="chip" onClick={() => markRunningLow(repository, item, shopping)}>
              S'acaba
            </button>
          )
        )}
        {productUrl && <BonpreuLink productName={item.name} productUrl={productUrl} />}
        {canEdit && (
          <>
            <button
              type="button"
              className="btn-icon"
              aria-label={`Enllaç de Bonpreu per a ${item.name}`}
              aria-expanded={editingUrl}
              onClick={() => setEditingUrl((current) => !current)}
            >
              <Link2 className="size-4" />
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label={`Treu ${item.name} dels habituals`}
              onClick={() => removePantryItem(repository, item)}
            >
              <Trash2 className="size-4" />
            </button>
          </>
        )}
      </div>
      {editingUrl && (
        <ProductUrlForm
          productName={item.name}
          productUrl={productUrl}
          onSave={(url) => setProductUrl(repository, item, url)}
          onClose={() => setEditingUrl(false)}
        />
      )}
    </li>
  )
}
