import { describe, expect, it } from "vitest"
import { createLocalRepository } from "@/lib/localRepository"
import { addShoppingItems, clearBoughtItems, markRunningLow, toggleShoppingItem } from "@/lib/shoppingActions"
import { makePantryItem, makeShoppingItem } from "@/test/factories"

const readAll = async (repository: ReturnType<typeof createLocalRepository>) => {
  const result: { shopping: unknown[]; pantry: unknown[] } = { shopping: [], pantry: [] }
  repository.subscribe("shopping", (items) => (result.shopping = items), () => {})()
  repository.subscribe("pantry", (items) => (result.pantry = items), () => {})()
  return result
}

describe("addShoppingItems", () => {
  it("skips duplicates and items already pending", async () => {
    const repository = createLocalRepository()
    const added = await addShoppingItems(repository, ["Llet", "llet", "Pa"], [makeShoppingItem({ name: "pa" })])
    expect(added).toBe(1)
    const { shopping } = await readAll(repository)
    expect(shopping).toEqual([expect.objectContaining({ name: "Llet", done: false, pantryId: null })])
  })
})

describe("markRunningLow", () => {
  it("flags the product and adds it to the list once", async () => {
    const repository = createLocalRepository()
    const oil = makePantryItem()
    await markRunningLow(repository, oil, [])
    const { shopping, pantry } = await readAll(repository)
    expect(pantry).toEqual([{ ...oil, runningLow: true }])
    expect(shopping).toEqual([expect.objectContaining({ name: "Oli", pantryId: oil.id })])
  })

  it("does not duplicate a product already on the list", async () => {
    const repository = createLocalRepository()
    await markRunningLow(repository, makePantryItem(), [makeShoppingItem({ name: "oli" })])
    expect((await readAll(repository)).shopping).toEqual([])
  })
})

describe("toggleShoppingItem", () => {
  it("restocks the linked product when bought and flags it again when unchecked", async () => {
    const repository = createLocalRepository()
    const oil = makePantryItem({ runningLow: true })
    const item = makeShoppingItem({ name: "Oli", pantryId: oil.id })

    await toggleShoppingItem(repository, item, [oil])
    expect((await readAll(repository)).pantry).toEqual([{ ...oil, runningLow: false }])

    await toggleShoppingItem(repository, { ...item, done: true }, [oil])
    expect((await readAll(repository)).pantry).toEqual([{ ...oil, runningLow: true }])
  })
})

describe("clearBoughtItems", () => {
  it("removes only bought items", async () => {
    const repository = createLocalRepository()
    const pending = makeShoppingItem({ id: "p" })
    const bought = makeShoppingItem({ id: "b", done: true })
    await repository.save("shopping", pending)
    await repository.save("shopping", bought)
    await clearBoughtItems(repository, [pending, bought])
    expect((await readAll(repository)).shopping).toEqual([pending])
  })
})
