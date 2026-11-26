import { normalizeText } from "@/lib/text"
import type { Recipe } from "@/lib/types"

const matchesQuery = (recipe: Recipe, query: string) =>
  [recipe.title, ...recipe.ingredients].some((text) => normalizeText(text).includes(query))

export const filterRecipes = (recipes: Recipe[], rawQuery: string, onlyFavorites = false) => {
  const query = normalizeText(rawQuery)
  return recipes
    .filter((recipe) => !onlyFavorites || recipe.favorite)
    .filter((recipe) => !query || matchesQuery(recipe, query))
    .toSorted((a, b) => b.createdAt - a.createdAt)
}
