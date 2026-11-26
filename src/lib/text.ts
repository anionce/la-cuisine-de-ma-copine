const STOP_WORDS = new Set(["a", "al", "als", "amb", "d", "de", "del", "dels", "el", "els", "i", "l", "la", "les"])

export const normalizeText = (text: string) =>
  text.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/·/g, "").toLowerCase().trim()

const stemWord = (word: string) => word.replace(/s$/, "").replace(/[aeiou]$/, "")

export const ingredientStems = (ingredient: string) =>
  normalizeText(ingredient)
    .split(/[^a-z0-9]+/)
    .filter((word) => word && !STOP_WORDS.has(word))
    .map(stemWord)

export const ingredientsMatch = (first: string, second: string) => {
  const firstStems = new Set(ingredientStems(first))
  return ingredientStems(second).some((stem) => firstStems.has(stem))
}

export const uniqueByText = (values: string[]) => {
  const seen = new Set<string>()
  return values.filter((value) => {
    const key = normalizeText(value)
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export const parseIngredients = (text: string) =>
  uniqueByText(text.split(/[\n,]/).map((line) => line.trim()))
