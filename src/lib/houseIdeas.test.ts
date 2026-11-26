import { describe, expect, it } from "vitest"
import { HOUSE_IDEAS, houseIdeasNotIn } from "@/lib/houseIdeas"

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
