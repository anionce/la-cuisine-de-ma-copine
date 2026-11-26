import { normalizeText } from "@/lib/text"
import type { ShoppingItem } from "@/lib/types"

const BONPREU_SEARCH_URL = "https://www.compraonline.bonpreuesclat.cat/search"

export const bonpreuSearchUrl = (productName: string) =>
  `${BONPREU_SEARCH_URL}?q=${encodeURIComponent(productName.trim())}`

export const sortShoppingItems = (items: ShoppingItem[]) =>
  items.toSorted((a, b) => Number(a.done) - Number(b.done) || a.createdAt - b.createdAt)

export const isPendingOnList = (items: ShoppingItem[], name: string) => {
  const key = normalizeText(name)
  return items.some((item) => !item.done && normalizeText(item.name) === key)
}

export const boughtItems = (items: ShoppingItem[]) => items.filter((item) => item.done)
