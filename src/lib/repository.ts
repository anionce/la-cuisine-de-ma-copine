import type { PantryItem, Recipe, ShoppingItem, VoiceNote } from "@/lib/types"

export type Collections = {
  recipes: Recipe
  voiceNotes: VoiceNote
  pantry: PantryItem
  shopping: ShoppingItem
}

export type CollectionName = keyof Collections

export type KitchenRepository = {
  subscribe: <K extends CollectionName>(
    name: K,
    onChange: (items: Collections[K][]) => void,
    onError: (error: Error) => void,
  ) => () => void
  get: <K extends CollectionName>(name: K, id: string) => Promise<Collections[K] | null>
  save: <K extends CollectionName>(name: K, item: Collections[K]) => Promise<void>
  remove: (name: CollectionName, id: string) => Promise<void>
}

export const newId = () => crypto.randomUUID()
