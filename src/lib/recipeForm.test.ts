import { describe, expect, it } from "vitest"
import { buildRecipe, draftFromRecipe, hasVoiceNoteAfter, parseMinutes, validateDraft } from "@/lib/recipeForm"
import { makeRecipe } from "@/test/factories"

describe("draftFromRecipe", () => {
  it("starts empty for a new recipe", () => {
    expect(draftFromRecipe()).toMatchObject({ title: "", ingredientsText: "", minutes: "", voiceNote: { kind: "keep" } })
  })

  it("fills the fields from an existing recipe", () => {
    expect(draftFromRecipe(makeRecipe())).toMatchObject({ title: "Truita de patates", ingredientsText: "patates\nous\nceba", minutes: "35" })
  })
})

describe("parseMinutes", () => {
  it.each([
    ["", null],
    [" 25 ", 25],
  ])("parses %j as %j", (text, expected) => {
    expect(parseMinutes(text)).toBe(expected)
  })

  it.each(["0", "-3", "2.5", "molt"])("rejects %j", (text) => {
    expect(parseMinutes(text)).toBeNaN()
  })
})

describe("validateDraft", () => {
  it("rejects a link that is not a web address", () => {
    expect(validateDraft({ ...draftFromRecipe(makeRecipe()), sourceUrl: "no és un enllaç" })).toMatch(/enllaç/)
  })

  it("accepts a recipe with a link and nothing else but a title", () => {
    expect(validateDraft({ ...draftFromRecipe(), title: "Ramen", sourceUrl: "youtube.com/watch?v=1" })).toBeNull()
  })

  it("asks for a title", () => {
    expect(validateDraft(draftFromRecipe())).toMatch(/títol/)
  })

  it("rejects invalid minutes", () => {
    expect(validateDraft({ ...draftFromRecipe(makeRecipe()), minutes: "molt" })).toMatch(/minuts/)
  })

  it("accepts a valid draft", () => {
    expect(validateDraft(draftFromRecipe(makeRecipe()))).toBeNull()
  })
})

describe("hasVoiceNoteAfter", () => {
  it("follows the change", () => {
    expect(hasVoiceNoteAfter({ kind: "keep" }, true)).toBe(true)
    expect(hasVoiceNoteAfter({ kind: "remove" }, true)).toBe(false)
    expect(hasVoiceNoteAfter({ kind: "replace", audio: "data:" }, false)).toBe(true)
  })
})

describe("buildRecipe", () => {
  it("trims fields and keeps identity from the base", () => {
    const base = { id: "x", authorName: "Cuinera", createdAt: 7, hasVoiceNote: false }
    const recipe = buildRecipe(
      { ...draftFromRecipe(), title: "  Hummus ", ingredientsText: "cigrons, tahina", minutes: "10", voiceNote: { kind: "replace", audio: "data:" } },
      base,
    )
    expect(recipe).toMatchObject({ id: "x", createdAt: 7, title: "Hummus", ingredients: ["cigrons", "tahina"], minutes: 10, hasVoiceNote: true })
  })
})
