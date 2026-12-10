import { describe, expect, it } from "vitest"
import { bonpreuSearchUrl, boughtItems, isPendingOnList, productUrlFor, sortShoppingItems } from "@/lib/shopping"
import { makePantryItem, makeShoppingItem } from "@/test/factories"

describe("bonpreuSearchUrl", () => {
  it("encodes the product name", () => {
    expect(bonpreuSearchUrl(" llet d'avena ")).toBe("https://www.compraonline.bonpreuesclat.cat/search?q=llet%20d'avena")
  })
})

describe("productUrlFor", () => {
  const brie = makePantryItem({ id: "brie", name: "Brie", productUrl: "https://www.compraonline.bonpreuesclat.cat/products/1" })

  it("uses the link of the usual product the item came from", () => {
    expect(productUrlFor(makeShoppingItem({ name: "altre nom", pantryId: "brie" }), [brie])).toBe(brie.productUrl)
  })

  it("finds the usual product by name when the item was typed by hand", () => {
    expect(productUrlFor(makeShoppingItem({ name: "brie" }), [brie])).toBe(brie.productUrl)
  })

  it("returns null when there is no saved link", () => {
    expect(productUrlFor(makeShoppingItem({ name: "Llet" }), [brie])).toBeNull()
    expect(productUrlFor(makeShoppingItem({ name: "Oli" }), [makePantryItem()])).toBeNull()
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
