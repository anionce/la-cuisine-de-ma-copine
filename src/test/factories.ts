import type { PantryItem, Recipe, ShoppingItem } from "@/lib/types"

export const makeRecipe = (overrides: Partial<Recipe> = {}): Recipe => ({
  id: "recipe-1",
  title: "Truita de patates",
  photo: null,
  body: "Fregir les patates i la ceba, barrejar amb l'ou i quallar.",
  ingredients: ["patates", "ous", "ceba"],
  mainIngredients: ["potato"],
  minutes: 35,
  hasVoiceNote: false,
  sourceUrl: null,
  favorite: false,
  authorName: "Cuinera",
  createdAt: 1,
  ...overrides,
})

export const makeShoppingItem = (overrides: Partial<ShoppingItem> = {}): ShoppingItem => ({
  id: "shopping-1",
  name: "Llet",
  done: false,
  pantryId: null,
  createdAt: 1,
  ...overrides,
})

export const makePantryItem = (overrides: Partial<PantryItem> = {}): PantryItem => ({
  id: "pantry-1",
  name: "Oli",
  runningLow: false,
  ...overrides,
})
