import { describe, expect, it } from "vitest"
import { fromStoredRecipe } from "@/lib/storedRecipe"
import { makeRecipe } from "@/test/factories"

const { mainIngredients: _unused, ...withoutMainIngredients } = makeRecipe()
const { sourceUrl: _noUrl, favorite: _noFavorite, ...withoutLinkFields } = makeRecipe()

describe("fromStoredRecipe", () => {
  it("keeps recipes that already have a list of main ingredients", () => {
    const recipe = makeRecipe({ mainIngredients: ["eggs", "potato"] })
    expect(fromStoredRecipe(recipe)).toEqual(recipe)
  })

  it("turns an old single main ingredient into a list", () => {
    const upgraded = fromStoredRecipe({ ...withoutMainIngredients, mainIngredient: "pasta" })
    expect(upgraded.mainIngredients).toEqual(["pasta"])
    expect(upgraded).not.toHaveProperty("mainIngredient")
  })

  it("uses an empty list when there was no main ingredient", () => {
    expect(fromStoredRecipe({ ...withoutMainIngredients, mainIngredient: null }).mainIngredients).toEqual([])
    expect(fromStoredRecipe(withoutMainIngredients).mainIngredients).toEqual([])
  })

  it("fills in the link and favourite fields of older recipes", () => {
    expect(fromStoredRecipe(withoutLinkFields)).toMatchObject({ sourceUrl: null, favorite: false })
  })
})
