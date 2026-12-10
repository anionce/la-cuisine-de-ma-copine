import { describe, expect, it } from "vitest"
import { findHouseIdea, HOUSE_IDEAS, houseIdeasNotIn } from "@/lib/houseIdeas"

describe("houseIdeasNotIn", () => {
  it("hides ideas that already exist in the recipe book", () => {
    const ideas = houseIdeasNotIn([{ title: "truita de patates " }])
    expect(ideas).toHaveLength(HOUSE_IDEAS.length - 1)
    expect(ideas.map((idea) => idea.title)).not.toContain("Truita de patates")
  })

  it("keeps every idea for an empty recipe book", () => {
    expect(houseIdeasNotIn([])).toEqual(HOUSE_IDEAS)
  })

  it("has unique ids", () => {
    expect(new Set(HOUSE_IDEAS.map((idea) => idea.id)).size).toBe(HOUSE_IDEAS.length)
  })
})

describe("HOUSE_IDEAS", () => {
  it("has 28 ideas, each with ingredients and steps", () => {
    expect(HOUSE_IDEAS).toHaveLength(28)
    for (const idea of HOUSE_IDEAS) {
      expect(idea.ingredients.length).toBeGreaterThan(0)
      expect(idea.steps.length).toBeGreaterThan(2)
    }
  })

  it("uses unique ids", () => {
    expect(new Set(HOUSE_IDEAS.map((idea) => idea.id)).size).toBe(HOUSE_IDEAS.length)
  })
})

describe("findHouseIdea", () => {
  it("finds an idea by id and returns null otherwise", () => {
    expect(findHouseIdea("hummus")?.title).toBe("Hummus")
    expect(findHouseIdea("res")).toBeNull()
    expect(findHouseIdea(undefined)).toBeNull()
  })
})
