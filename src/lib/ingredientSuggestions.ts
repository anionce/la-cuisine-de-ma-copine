import { HOUSE_IDEAS } from "@/lib/houseIdeas"
import { normalizeText, parseIngredients, uniqueByText } from "@/lib/text"
import type { PantryItem, Recipe } from "@/lib/types"

export const MAX_INGREDIENT_SUGGESTIONS = 6

const SEGMENT_SEPARATOR = /[\n,]/

export const ingredientVocabulary = (recipes: Recipe[], pantry: PantryItem[]) =>
  uniqueByText([
    ...recipes.flatMap((recipe) => recipe.ingredients),
    ...pantry.map((item) => item.name),
    ...HOUSE_IDEAS.flatMap((idea) => idea.ingredients),
  ])

export const splitTyping = (text: string) => {
  const segments = text.split(SEGMENT_SEPARATOR)
  const current = segments.pop() ?? ""
  return { finished: parseIngredients(segments.join(",")), current: current.trim() }
}

const startsAnyWord = (name: string, query: string) => name.split(/\s+/).some((word) => word.startsWith(query))

export const suggestIngredients = (query: string, vocabulary: string[], exclude: string[]) => {
  const normalizedQuery = normalizeText(query)
  if (!normalizedQuery) return []
  const excluded = new Set(exclude.map(normalizeText))
  return vocabulary
    .map((name) => ({ name, key: normalizeText(name) }))
    .filter(({ key }) => !excluded.has(key) && key.includes(normalizedQuery))
    .sort(
      (a, b) =>
        Number(b.key.startsWith(normalizedQuery)) - Number(a.key.startsWith(normalizedQuery)) ||
        Number(startsAnyWord(b.key, normalizedQuery)) - Number(startsAnyWord(a.key, normalizedQuery)) ||
        a.name.localeCompare(b.name, "ca"),
    )
    .slice(0, MAX_INGREDIENT_SUGGESTIONS)
    .map(({ name }) => name)
}
