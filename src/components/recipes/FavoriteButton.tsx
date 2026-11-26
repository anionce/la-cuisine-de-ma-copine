import { useState } from "react"
import { Heart } from "lucide-react"
import { useKitchen } from "@/hooks/useKitchen"
import { toggleFavorite } from "@/lib/recipeActions"
import type { Recipe } from "@/lib/types"

type Props = {
  recipe: Recipe
}

export const FavoriteButton = ({ recipe }: Props) => {
  const { repository } = useKitchen()
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    setBusy(true)
    try {
      await toggleFavorite(repository, recipe)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      type="button"
      className="btn-icon"
      aria-label="Preferida"
      aria-pressed={recipe.favorite}
      disabled={busy}
      onClick={handleClick}
    >
      <Heart className={`size-5 ${recipe.favorite ? "fill-granate text-granate" : ""}`} />
    </button>
  )
}
