import type { MainIngredientId } from "@/lib/mainIngredients"
import { ingredientsMatch } from "@/lib/text"
import type { Recipe, TimeBudget } from "@/lib/types"

export const QUICK_RECIPE_MAX_MINUTES = 30

export type IdeaCriteria = {
  available: string[]
  time: TimeBudget | null
  mainIngredients: MainIngredientId[]
}

type Cookable = Pick<Recipe, "ingredients" | "mainIngredients" | "minutes">

export type Suggestion<T> = {
  item: T
  have: string[]
  missing: string[]
}

export const hasCriteria = (criteria: IdeaCriteria) =>
  criteria.available.length > 0 || criteria.time !== null || criteria.mainIngredients.length > 0

const fitsTime = (minutes: number | null, time: TimeBudget | null) =>
  time !== "short" || (minutes !== null && minutes <= QUICK_RECIPE_MAX_MINUTES)

const fitsMainIngredients = (recipeMains: MainIngredientId[], wanted: MainIngredientId[]) =>
  wanted.length === 0 || recipeMains.some((main) => wanted.includes(main))

const toSuggestion = <T extends Cookable>(item: T, available: string[]): Suggestion<T> => {
  const have = item.ingredients.filter((ingredient) => available.some((owned) => ingredientsMatch(ingredient, owned)))
  return { item, have, missing: item.ingredients.filter((ingredient) => !have.includes(ingredient)) }
}

export const suggestRecipes = <T extends Cookable>(items: T[], criteria: IdeaCriteria): Suggestion<T>[] =>
  items
    .filter((item) => fitsTime(item.minutes, criteria.time))
    .filter((item) => fitsMainIngredients(item.mainIngredients, criteria.mainIngredients))
    .map((item) => toSuggestion(item, criteria.available))
    .filter((suggestion) => criteria.available.length === 0 || suggestion.have.length > 0)
    .sort((a, b) => a.missing.length - b.missing.length || b.have.length - a.have.length)
