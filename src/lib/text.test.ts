import { describe, expect, it } from "vitest"
import { ingredientStems, ingredientsMatch, normalizeText, parseIngredients, uniqueByText } from "@/lib/text"

describe("normalizeText", () => {
  it("removes accents, middle dots and case", () => {
    expect(normalizeText("  Col·liflor Àvia ")).toBe("colliflor avia")
  })
})

describe("ingredientStems", () => {
  it("ignores stop words and plural endings", () => {
    expect(ingredientStems("Salsa de soja")).toEqual(["sals", "soj"])
    expect(ingredientStems("patates")).toEqual(ingredientStems("patata"))
  })

  it("returns nothing for empty text", () => {
    expect(ingredientStems("   ")).toEqual([])
  })
})

describe("ingredientsMatch", () => {
  it.each([
    ["patates", "patata"],
    ["Tomàquets", "tomaquet"],
    ["ous", "ou"],
    ["cebes", "ceba"],
    ["llet de coco", "coco"],
  ])("matches %s with %s", (first, second) => {
    expect(ingredientsMatch(first, second)).toBe(true)
  })

  it("does not match words that only share letters", () => {
    expect(ingredientsMatch("brou", "ou")).toBe(false)
    expect(ingredientsMatch("pastanaga", "pasta")).toBe(false)
  })
})

describe("uniqueByText", () => {
  it("keeps the first spelling and drops blanks", () => {
    expect(uniqueByText(["Arròs", "arros", "", "Pa"])).toEqual(["Arròs", "Pa"])
  })
})

describe("parseIngredients", () => {
  it("splits by lines and commas", () => {
    expect(parseIngredients("pasta, tomàquet\n\n alfàbrega \nPasta")).toEqual(["pasta", "tomàquet", "alfàbrega"])
  })
})
