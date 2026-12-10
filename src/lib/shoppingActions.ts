import { newId, type KitchenRepository } from "@/lib/repository"
import { boughtItems, isPendingOnList } from "@/lib/shopping"
import { uniqueByText } from "@/lib/text"
import type { PantryItem, ShoppingItem } from "@/lib/types"

const newShoppingItem = (name: string, pantryId: string | null = null): ShoppingItem => ({
  id: newId(),
  name: name.trim(),
  done: false,
  pantryId,
  createdAt: Date.now(),
})

export const addShoppingItems = async (repository: KitchenRepository, names: string[], current: ShoppingItem[]) => {
  const fresh = uniqueByText(names).filter((name) => !isPendingOnList(current, name))
  await Promise.all(fresh.map((name) => repository.save("shopping", newShoppingItem(name))))
  return fresh.length
}

export const toggleShoppingItem = async (repository: KitchenRepository, item: ShoppingItem, pantry: PantryItem[]) => {
  const done = !item.done
  await repository.save("shopping", { ...item, done })
  const pantryItem = pantry.find((entry) => entry.id === item.pantryId)
  if (pantryItem) await repository.save("pantry", { ...pantryItem, runningLow: !done })
}

export const removeShoppingItem = (repository: KitchenRepository, item: ShoppingItem) =>
  repository.remove("shopping", item.id)

export const clearBoughtItems = (repository: KitchenRepository, items: ShoppingItem[]) =>
  Promise.all(boughtItems(items).map((item) => repository.remove("shopping", item.id)))

export const addPantryItem = (repository: KitchenRepository, name: string) =>
  repository.save("pantry", { id: newId(), name: name.trim(), runningLow: false })

export const removePantryItem = (repository: KitchenRepository, item: PantryItem) =>
  repository.remove("pantry", item.id)

export const setProductUrl = (repository: KitchenRepository, item: PantryItem, productUrl: string | null) =>
  repository.save("pantry", { ...item, productUrl })

export const markRunningLow = async (repository: KitchenRepository, item: PantryItem, shopping: ShoppingItem[]) => {
  await repository.save("pantry", { ...item, runningLow: true })
  if (!isPendingOnList(shopping, item.name)) await repository.save("shopping", newShoppingItem(item.name, item.id))
}
