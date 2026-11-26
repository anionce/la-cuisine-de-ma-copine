import { create } from "zustand"
import type { PantryItem, Recipe, ShoppingItem } from "@/lib/types"

type KitchenState = {
  recipes: Recipe[]
  pantry: PantryItem[]
  shopping: ShoppingItem[]
  loaded: boolean
  error: string | null
  setRecipes: (recipes: Recipe[]) => void
  setPantry: (pantry: PantryItem[]) => void
  setShopping: (shopping: ShoppingItem[]) => void
  setError: (error: string | null) => void
  reset: () => void
}

const initialData = { recipes: [], pantry: [], shopping: [], loaded: false, error: null }

export const useKitchenStore = create<KitchenState>()((set) => ({
  ...initialData,
  setRecipes: (recipes) => set({ recipes, loaded: true }),
  setPantry: (pantry) => set({ pantry }),
  setShopping: (shopping) => set({ shopping }),
  setError: (error) => set({ error }),
  reset: () => set(initialData),
}))
