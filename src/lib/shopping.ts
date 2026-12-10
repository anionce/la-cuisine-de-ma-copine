import { normalizeText } from "@/lib/text"
import type { PantryItem, ShoppingItem } from "@/lib/types"

const BONPREU_SEARCH_URL = "https://www.compraonline.bonpreuesclat.cat/search"

export const bonpreuSearchUrl = (productName: string) =>
  `${BONPREU_SEARCH_URL}?q=${encodeURIComponent(productName.trim())}`

export const sortShoppingItems = (items: ShoppingItem[]) =>
  items.toSorted((a, b) => Number(a.done) - Number(b.done) || a.createdAt - b.createdAt)

export const isPendingOnList = (items: ShoppingItem[], name: string) => {
  const key = normalizeText(name)
  return items.some((item) => !item.done && normalizeText(item.name) === key)
}

export const productUrlFor = (item: ShoppingItem, pantry: PantryItem[]) => {
  const key = normalizeText(item.name)
  const match = pantry.find((entry) => entry.id === item.pantryId) ?? pantry.find((entry) => normalizeText(entry.name) === key)
  return match?.productUrl ?? null
}

export const boughtItems = (items: ShoppingItem[]) => items.filter((item) => item.done)
