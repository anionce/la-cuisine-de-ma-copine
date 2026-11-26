import type { VoiceNoteChange } from "@/lib/recipeForm"
import type { KitchenRepository } from "@/lib/repository"
import type { Recipe } from "@/lib/types"

export const saveRecipe = async (repository: KitchenRepository, recipe: Recipe, voiceNote: VoiceNoteChange) => {
  if (voiceNote.kind === "replace") await repository.save("voiceNotes", { id: recipe.id, audio: voiceNote.audio })
  await repository.save("recipes", recipe)
  if (voiceNote.kind === "remove") await repository.remove("voiceNotes", recipe.id)
}

export const toggleFavorite = (repository: KitchenRepository, recipe: Recipe) =>
  repository.save("recipes", { ...recipe, favorite: !recipe.favorite })

export const deleteRecipe = async (repository: KitchenRepository, recipe: Recipe) => {
  await repository.remove("recipes", recipe.id)
  if (recipe.hasVoiceNote) await repository.remove("voiceNotes", recipe.id)
}
