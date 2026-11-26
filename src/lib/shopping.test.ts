import { describe, expect, it } from "vitest"
import { bonpreuSearchUrl, boughtItems, isPendingOnList, sortShoppingItems } from "@/lib/shopping"
import { makeShoppingItem } from "@/test/factories"

describe("bonpreuSearchUrl", () => {
  it("encodes the product name", () => {
    expect(bonpreuSearchUrl(" llet d'avena ")).toBe("https://www.compraonline.bonpreuesclat.cat/search?q=llet%20d'avena")
  })
})

describe("sortShoppingItems", () => {
  it("puts pending items first in the order they were added", () => {
    const items = [
      makeShoppingItem({ id: "done", done: true, createdAt: 0 }),
      makeShoppingItem({ id: "late", createdAt: 5 }),
      makeShoppingItem({ id: "early", createdAt: 1 }),
    ]
    expect(sortShoppingItems(items).map((i) => i.id)).toEqual(["early", "late", "done"])
  })
})

describe("isPendingOnList", () => {
  it("ignores case, accents and bought items", () => {
    const items = [makeShoppingItem({ name: "Pèsols" }), makeShoppingItem({ name: "Pa", done: true })]
    expect(isPendingOnList(items, "pesols")).toBe(true)
    expect(isPendingOnList(items, "pa")).toBe(false)
  })
})

describe("boughtItems", () => {
  it("returns only the bought ones", () => {
    expect(boughtItems([makeShoppingItem(), makeShoppingItem({ id: "b", done: true })]).map((i) => i.id)).toEqual(["b"])
  })
})
