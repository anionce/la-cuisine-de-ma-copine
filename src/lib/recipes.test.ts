import { describe, expect, it } from "vitest"
import { filterRecipes } from "@/lib/recipes"
import { makeRecipe } from "@/test/factories"

const older = makeRecipe({ id: "a", title: "Crema de carbassa", ingredients: ["carbassa", "ceba"], createdAt: 1 })
const newer = makeRecipe({ id: "b", title: "Arròs negre", ingredients: ["arròs", "sípia", "Ceba"], createdAt: 2 })

describe("filterRecipes", () => {
  it("returns every recipe newest first without a query", () => {
    expect(filterRecipes([older, newer], " ").map((r) => r.id)).toEqual(["b", "a"])
  })

  it("matches titles and ingredients ignoring accents", () => {
    expect(filterRecipes([older, newer], "arros").map((r) => r.id)).toEqual(["b"])
    expect(filterRecipes([older, newer], "sipia").map((r) => r.id)).toEqual(["b"])
  })

  it("can keep only favourite recipes", () => {
    const favorite = makeRecipe({ id: "c", favorite: true })
    expect(filterRecipes([older, favorite, newer], "", true).map((r) => r.id)).toEqual(["c"])
  })
})
