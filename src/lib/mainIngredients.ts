export const MAIN_INGREDIENTS = [
  { id: "pasta", label: "Pasta" },
  { id: "rice", label: "Arròs" },
  { id: "lentils", label: "Llenties" },
  { id: "chickpeas", label: "Cigrons" },
  { id: "beans", label: "Mongetes" },
  { id: "potato", label: "Patata" },
  { id: "eggs", label: "Ous" },
  { id: "chicken", label: "Pollastre" },
  { id: "fish", label: "Peix" },
  { id: "vegetables", label: "Verdura" },
] as const

export type MainIngredientId = (typeof MAIN_INGREDIENTS)[number]["id"]

export const mainIngredientLabel = (id: MainIngredientId) =>
  MAIN_INGREDIENTS.find((ingredient) => ingredient.id === id)?.label ?? id

export const mainIngredientsLabel = (ids: readonly MainIngredientId[]) => ids.map(mainIngredientLabel).join(", ")
