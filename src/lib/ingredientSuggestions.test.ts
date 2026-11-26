import { describe, expect, it } from "vitest"
import { ingredientVocabulary, MAX_INGREDIENT_SUGGESTIONS, splitTyping, suggestIngredients } from "@/lib/ingredientSuggestions"
import { makePantryItem, makeRecipe } from "@/test/factories"

const vocabulary = ["tomàquet", "ceba", "ceba tendra", "carbassó", "pebrot", "all tendre"]

describe("suggestIngredients", () => {
  it("returns nothing for an empty query", () => {
    expect(suggestIngredients("  ", vocabulary, [])).toEqual([])
  })

  it("matches ignoring accents and case", () => {
    expect(suggestIngredients("TOMA", vocabulary, [])).toEqual(["tomàquet"])
  })

  it("puts names that start with the query first, then words that start with it", () => {
    expect(suggestIngredients("te", ["pastanaga tendra", "tempeh", "mantega"], [])).toEqual(["tempeh", "pastanaga tendra", "mantega"])
  })

  it("skips ingredients that are already added", () => {
    expect(suggestIngredients("ceb", vocabulary, ["Ceba"])).toEqual(["ceba tendra"])
  })

  it("limits the number of suggestions", () => {
    const many = Array.from({ length: 10 }, (_, index) => `oli ${index}`)
    expect(suggestIngredients("oli", many, [])).toHaveLength(MAX_INGREDIENT_SUGGESTIONS)
  })
})

describe("splitTyping", () => {
  it("separates finished ingredients from the one being typed", () => {
    expect(splitTyping("ceba, all ,tom")).toEqual({ finished: ["ceba", "all"], current: "tom" })
  })

  it("has no finished ingredients without a comma", () => {
    expect(splitTyping("tom")).toEqual({ finished: [], current: "tom" })
  })
})

describe("ingredientVocabulary", () => {
  it("joins recipe, pantry and built-in ingredients without duplicates", () => {
    const words = ingredientVocabulary([makeRecipe({ ingredients: ["sípia", "Ceba"] })], [makePantryItem({ name: "safrà" })])
    expect(words).toEqual(expect.arrayContaining(["sípia", "safrà", "cigrons"]))
    expect(words.filter((word) => word.toLowerCase() === "ceba")).toHaveLength(1)
  })
})
