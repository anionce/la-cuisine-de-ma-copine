import type { MainIngredientId } from "@/lib/mainIngredients"
import { normalizeSourceUrl } from "@/lib/sourceUrl"
import { parseIngredients } from "@/lib/text"
import type { Recipe } from "@/lib/types"

export type VoiceNoteChange = { kind: "keep" } | { kind: "replace"; audio: string } | { kind: "remove" }

export type RecipeDraft = {
  title: string
  sourceUrl: string
  favorite: boolean
  photo: string | null
  body: string
  ingredientsText: string
  mainIngredients: MainIngredientId[]
  minutes: string
  voiceNote: VoiceNoteChange
}

type RecipeBase = Pick<Recipe, "id" | "authorName" | "createdAt" | "hasVoiceNote">

export const draftFromRecipe = (recipe?: Recipe): RecipeDraft => ({
  title: recipe?.title ?? "",
  sourceUrl: recipe?.sourceUrl ?? "",
  favorite: recipe?.favorite ?? false,
  photo: recipe?.photo ?? null,
  body: recipe?.body ?? "",
  ingredientsText: recipe?.ingredients.join("\n") ?? "",
  mainIngredients: recipe?.mainIngredients ?? [],
  minutes: recipe?.minutes?.toString() ?? "",
  voiceNote: { kind: "keep" },
})

export const parseMinutes = (text: string) => {
  const trimmed = text.trim()
  if (!trimmed) return null
  const minutes = Number(trimmed)
  return Number.isInteger(minutes) && minutes > 0 ? minutes : Number.NaN
}

export const validateDraft = (draft: RecipeDraft) => {
  if (!draft.title.trim()) return "Posa-li un títol a la recepta"
  if (draft.sourceUrl.trim() && !normalizeSourceUrl(draft.sourceUrl)) return "L'enllaç no sembla una adreça web"
  if (Number.isNaN(parseMinutes(draft.minutes))) return "El temps ha de ser un nombre de minuts"
  return null
}

export const hasVoiceNoteAfter = (change: VoiceNoteChange, hadVoiceNote: boolean) =>
  change.kind === "keep" ? hadVoiceNote : change.kind === "replace"

export const buildRecipe = (draft: RecipeDraft, base: RecipeBase): Recipe => ({
  id: base.id,
  authorName: base.authorName,
  createdAt: base.createdAt,
  title: draft.title.trim(),
  sourceUrl: normalizeSourceUrl(draft.sourceUrl),
  favorite: draft.favorite,
  photo: draft.photo,
  body: draft.body.trim(),
  ingredients: parseIngredients(draft.ingredientsText),
  mainIngredients: draft.mainIngredients,
  minutes: parseMinutes(draft.minutes),
  hasVoiceNote: hasVoiceNoteAfter(draft.voiceNote, base.hasVoiceNote),
})
