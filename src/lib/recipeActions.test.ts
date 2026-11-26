import { describe, expect, it } from "vitest"
import { createLocalRepository } from "@/lib/localRepository"
import { deleteRecipe, saveRecipe } from "@/lib/recipeActions"
import { makeRecipe } from "@/test/factories"

describe("saveRecipe", () => {
  it("stores the voice note apart from the recipe", async () => {
    const repository = createLocalRepository()
    const recipe = makeRecipe({ hasVoiceNote: true })
    await saveRecipe(repository, recipe, { kind: "replace", audio: "data:audio/webm;base64,AA" })
    await expect(repository.get("recipes", recipe.id)).resolves.toEqual(recipe)
    await expect(repository.get("voiceNotes", recipe.id)).resolves.toEqual({ id: recipe.id, audio: "data:audio/webm;base64,AA" })
  })

  it("removes the voice note when asked", async () => {
    const repository = createLocalRepository()
    await repository.save("voiceNotes", { id: "recipe-1", audio: "data:" })
    await saveRecipe(repository, makeRecipe(), { kind: "remove" })
    await expect(repository.get("voiceNotes", "recipe-1")).resolves.toBeNull()
  })
})

describe("deleteRecipe", () => {
  it("removes the recipe and its voice note", async () => {
    const repository = createLocalRepository()
    const recipe = makeRecipe({ hasVoiceNote: true })
    await saveRecipe(repository, recipe, { kind: "replace", audio: "data:" })
    await deleteRecipe(repository, recipe)
    await expect(repository.get("recipes", recipe.id)).resolves.toBeNull()
    await expect(repository.get("voiceNotes", recipe.id)).resolves.toBeNull()
  })
})
