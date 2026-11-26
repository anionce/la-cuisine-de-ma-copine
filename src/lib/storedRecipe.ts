import type { MainIngredientId } from "@/lib/mainIngredients"
import type { Recipe } from "@/lib/types"

type StoredRecipe = Omit<Recipe, "mainIngredients" | "sourceUrl" | "favorite"> & {
  mainIngredients?: MainIngredientId[]
  mainIngredient?: MainIngredientId | null
  sourceUrl?: string | null
  favorite?: boolean
}

export const fromStoredRecipe = ({ mainIngredient, mainIngredients, sourceUrl, favorite, ...recipe }: StoredRecipe): Recipe => ({
  ...recipe,
  mainIngredients: mainIngredients ?? (mainIngredient ? [mainIngredient] : []),
  sourceUrl: sourceUrl ?? null,
  favorite: favorite ?? false,
})
