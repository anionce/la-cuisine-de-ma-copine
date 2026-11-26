import { useState, type FormEvent } from "react"
import { PhotoField } from "@/components/recipes/PhotoField"
import { VoiceNoteField } from "@/components/recipes/VoiceNoteField"
import { MultiChipGroup } from "@/components/ui/MultiChipGroup"
import { useKitchen } from "@/hooks/useKitchen"
import { MAIN_INGREDIENTS } from "@/lib/mainIngredients"
import { saveRecipe } from "@/lib/recipeActions"
import { buildRecipe, draftFromRecipe, validateDraft, type RecipeDraft } from "@/lib/recipeForm"
import { newId } from "@/lib/repository"
import type { Recipe } from "@/lib/types"

type Props = {
  recipe?: Recipe
  onSaved: (recipeId: string) => void
  onCancel: () => void
}

export const RecipeForm = ({ recipe, onSaved, onCancel }: Props) => {
  const { repository, authorName } = useKitchen()
  const [draft, setDraft] = useState(() => draftFromRecipe(recipe))
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const update = <K extends keyof RecipeDraft>(key: K, value: RecipeDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }))

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const problem = validateDraft(draft)
    if (problem) {
      setError(problem)
      return
    }
    const base = recipe ?? { id: newId(), authorName, createdAt: Date.now(), hasVoiceNote: false }
    const saved = buildRecipe(draft, base)
    setError(null)
    setSaving(true)
    try {
      await saveRecipe(repository, saved, draft.voiceNote)
      onSaved(saved.id)
    } catch {
      setError("No s'ha pogut desar la recepta. Torna-ho a provar.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label className="field-label" htmlFor="recipe-title">
          Títol
        </label>
        <input
          id="recipe-title"
          className="field"
          placeholder="Canelons de l'àvia"
          value={draft.title}
          onChange={(event) => update("title", event.target.value)}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="recipe-source">
          Enllaç <span className="font-normal text-muted">(si l'has trobat a internet)</span>
        </label>
        <input
          id="recipe-source"
          className="field"
          inputMode="url"
          autoComplete="off"
          placeholder="https://…"
          value={draft.sourceUrl}
          onChange={(event) => update("sourceUrl", event.target.value)}
        />
      </div>
      <label className="flex cursor-pointer items-center gap-3 font-semibold">
        <input
          type="checkbox"
          className="size-5 accent-granate"
          checked={draft.favorite}
          onChange={(event) => update("favorite", event.target.checked)}
        />
        Preferida
      </label>
      <PhotoField photo={draft.photo} onChange={(photo) => update("photo", photo)} />
      <div>
        <label className="field-label" htmlFor="recipe-ingredients">
          Ingredients <span className="font-normal text-muted">(un per línia)</span>
        </label>
        <textarea
          id="recipe-ingredients"
          className="field min-h-28"
          placeholder={"pasta\ntomàquet\nalfàbrega"}
          value={draft.ingredientsText}
          onChange={(event) => update("ingredientsText", event.target.value)}
        />
      </div>
      <div>
        <label className="field-label" htmlFor="recipe-body">
          Com es fa
        </label>
        <textarea
          id="recipe-body"
          className="field min-h-40"
          value={draft.body}
          onChange={(event) => update("body", event.target.value)}
        />
      </div>
      <VoiceNoteField
        recipeId={recipe?.id ?? null}
        hasSavedNote={recipe?.hasVoiceNote ?? false}
        change={draft.voiceNote}
        onChange={(voiceNote) => update("voiceNote", voiceNote)}
      />
      <MultiChipGroup
        label="Ingredients principals"
        hint="Pots triar-ne més d'un."
        options={MAIN_INGREDIENTS}
        value={draft.mainIngredients}
        onChange={(mainIngredients) => update("mainIngredients", mainIngredients)}
      />
      <div>
        <label className="field-label" htmlFor="recipe-minutes">
          Temps (minuts)
        </label>
        <input
          id="recipe-minutes"
          className="field max-w-32"
          inputMode="numeric"
          value={draft.minutes}
          onChange={(event) => update("minutes", event.target.value)}
        />
      </div>
      {error && <p role="alert" className="text-sm font-semibold text-granate">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="btn-primary flex-1" disabled={saving}>
          {saving ? "Desant…" : "Desa la recepta"}
        </button>
        <button type="button" className="btn-ghost" onClick={onCancel}>
          Cancel·la
        </button>
      </div>
    </form>
  )
}
