import { useState } from "react"
import { Link } from "react-router-dom"
import { X } from "lucide-react"
import { SuggestionCard } from "@/components/recipes/SuggestionCard"
import { FridgeInput } from "@/components/ideas/FridgeInput"
import { ChipGroup } from "@/components/ui/ChipGroup"
import { EmptyState } from "@/components/ui/EmptyState"
import { MultiChipGroup } from "@/components/ui/MultiChipGroup"
import { houseIdeasNotIn } from "@/lib/houseIdeas"
import { MAIN_INGREDIENTS, type MainIngredientId } from "@/lib/mainIngredients"
import { ingredientVocabulary } from "@/lib/ingredientSuggestions"
import { hasCriteria, QUICK_RECIPE_MAX_MINUTES, suggestRecipes } from "@/lib/suggestions"
import { uniqueByText } from "@/lib/text"
import type { TimeBudget } from "@/lib/types"
import { useKitchenStore } from "@/store/useKitchenStore"

const TIME_OPTIONS = [
  { id: "short", label: `Poc temps (fins a ${QUICK_RECIPE_MAX_MINUTES} min)` },
  { id: "long", label: "Temps de sobres" },
] as const satisfies readonly { id: TimeBudget; label: string }[]

const MAX_HOUSE_IDEAS = 6

export const IdeasPage = () => {
  const recipes = useKitchenStore((state) => state.recipes)
  const pantry = useKitchenStore((state) => state.pantry)
  const [available, setAvailable] = useState<string[]>([])
  const [time, setTime] = useState<TimeBudget | null>(null)
  const [mainIngredients, setMainIngredients] = useState<MainIngredientId[]>([])

  const criteria = { available, time, mainIngredients }
  const ownIdeas = suggestRecipes(recipes, criteria)
  const houseIdeas = suggestRecipes(houseIdeasNotIn(recipes), criteria).slice(0, MAX_HOUSE_IDEAS)

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Què cuino avui?</h1>
        <p className="text-muted">Digues què tens i quant de temps, i et donem idees.</p>
      </div>
      <div className="card space-y-5 p-4">
        <div className="space-y-2">
          <div>
            <span className="field-label">Què tens a la nevera?</span>
            <p className="text-xs text-muted">Escriu i tria una opció, o separa'ls amb comes i prem +.</p>
          </div>
          <FridgeInput
            vocabulary={ingredientVocabulary(recipes, pantry)}
            added={available}
            onAdd={(ingredients) => setAvailable((current) => uniqueByText([...current, ...ingredients]))}
          />
          {available.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {available.map((ingredient) => (
                <li key={ingredient}>
                  <button
                    type="button"
                    className="chip flex items-center gap-1"
                    aria-label={`Treu ${ingredient}`}
                    onClick={() => setAvailable((current) => current.filter((entry) => entry !== ingredient))}
                  >
                    {ingredient}
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ChipGroup label="Quant de temps tens?" options={TIME_OPTIONS} value={time} onChange={setTime} />
        <MultiChipGroup
          label="Ingredient principal"
          hint="Pots triar-ne més d'un."
          options={MAIN_INGREDIENTS}
          value={mainIngredients}
          onChange={setMainIngredients}
        />
      </div>
      {!hasCriteria(criteria) ? (
        <EmptyState title="Tria alguna cosa i et proposem receptes" />
      ) : (
        <>
          <section className="space-y-3">
            <h2 className="text-xl">Del vostre receptari</h2>
            {ownIdeas.length === 0 ? (
              <p className="text-sm text-muted">
                {houseIdeas.length > 0 ? "Cap recepta vostra encaixa. Mireu les idees de sota!" : "Cap recepta encaixa amb el que has triat."}
              </p>
            ) : (
              ownIdeas.map((suggestion) => (
                <SuggestionCard
                  key={suggestion.item.id}
                  suggestion={suggestion}
                  title={<Link to={`/receptes/${suggestion.item.id}`} className="hover:underline">{suggestion.item.title}</Link>}
                />
              ))
            )}
          </section>
          {houseIdeas.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-xl">Altres idees</h2>
              {houseIdeas.map((suggestion) => (
                <SuggestionCard key={suggestion.item.id} suggestion={suggestion} title={suggestion.item.title} />
              ))}
            </section>
          )}
        </>
      )}
    </section>
  )
}
