import { describe, expect, it } from "vitest"
import { hasCriteria, suggestRecipes, type IdeaCriteria } from "@/lib/suggestions"
import { makeRecipe } from "@/test/factories"

const noCriteria: IdeaCriteria = { available: [], time: null, mainIngredients: [] }

const omelette = makeRecipe({ id: "omelette", ingredients: ["patates", "ous", "ceba"], minutes: 35, mainIngredients: ["potato"] })
const pasta = makeRecipe({ id: "pasta", ingredients: ["espaguetis", "tomàquet", "all"], minutes: 20, mainIngredients: ["pasta"] })
const stew = makeRecipe({ id: "stew", ingredients: ["llenties", "ceba"], minutes: null, mainIngredients: ["lentils"] })

describe("hasCriteria", () => {
  it("is false only when nothing is chosen", () => {
    expect(hasCriteria(noCriteria)).toBe(false)
    expect(hasCriteria({ ...noCriteria, time: "long" })).toBe(true)
  })
})

describe("suggestRecipes", () => {
  it("keeps only quick recipes with a known time when time is short", () => {
    const ids = suggestRecipes([omelette, pasta, stew], { ...noCriteria, time: "short" }).map((s) => s.item.id)
    expect(ids).toEqual(["pasta"])
  })

  it("does not filter by time when there is time to spare", () => {
    expect(suggestRecipes([omelette, pasta, stew], { ...noCriteria, time: "long" })).toHaveLength(3)
  })

  it("filters by main ingredient", () => {
    const ids = suggestRecipes([omelette, pasta, stew], { ...noCriteria, mainIngredients: ["lentils"] }).map((s) => s.item.id)
    expect(ids).toEqual(["stew"])
  })

  it("keeps recipes that share any of the chosen main ingredients", () => {
    const ids = suggestRecipes([omelette, pasta, stew], { ...noCriteria, mainIngredients: ["lentils", "pasta"] }).map((s) => s.item.id)
    expect(ids.toSorted()).toEqual(["pasta", "stew"])
  })

  it("matches a recipe with several main ingredients by any of them", () => {
    const fried = makeRecipe({ id: "fried", mainIngredients: ["eggs", "potato"] })
    expect(suggestRecipes([fried], { ...noCriteria, mainIngredients: ["potato"] })).toHaveLength(1)
  })

  it("requires at least one owned ingredient and ranks by fewest missing", () => {
    const suggestions = suggestRecipes([omelette, pasta, stew], { ...noCriteria, available: ["ceba", "llentia"] })
    expect(suggestions.map((s) => s.item.id)).toEqual(["stew", "omelette"])
    expect(suggestions[1]).toMatchObject({ have: ["ceba"], missing: ["patates", "ous"] })
  })

  it("returns nothing when no recipe fits", () => {
    expect(suggestRecipes([pasta], { ...noCriteria, available: ["xocolata"] })).toEqual([])
  })
})
