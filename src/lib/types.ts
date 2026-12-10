import type { MainIngredientId } from "@/lib/mainIngredients"

export type Recipe = {
  id: string
  title: string
  photo: string | null
  body: string
  ingredients: string[]
  mainIngredients: MainIngredientId[]
  minutes: number | null
  hasVoiceNote: boolean
  sourceUrl: string | null
  favorite: boolean
  authorName: string
  createdAt: number
}

export type VoiceNote = {
  id: string
  audio: string
}

export type PantryItem = {
  id: string
  name: string
  runningLow: boolean
  productUrl?: string | null
}

export type ShoppingItem = {
  id: string
  name: string
  done: boolean
  pantryId: string | null
  createdAt: number
}

export type TimeBudget = "short" | "long"
