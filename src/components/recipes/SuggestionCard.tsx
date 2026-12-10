import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import type { HouseIdea } from "@/lib/houseIdeas"
import type { Suggestion } from "@/lib/suggestions"
import type { Recipe } from "@/lib/types"

type Props = {
  suggestion: Suggestion<Pick<Recipe, "title" | "minutes" | "mainIngredients"> | HouseIdea>
  to: string
}

export const SuggestionCard = ({ suggestion, to }: Props) => (
  <Link to={to} className="card flex items-center gap-3 p-4 transition hover:border-granate">
    <div className="flex-1 space-y-2">
      <h3 className="text-lg leading-snug text-granate">{suggestion.item.title}</h3>
      <RecipeMeta recipe={suggestion.item} />
      {suggestion.have.length > 0 && (
        <p className="text-sm">
          <span className="font-bold text-sage">Ja tens:</span> {suggestion.have.join(", ")}
        </p>
      )}
      {suggestion.missing.length > 0 && (
        <p className="text-sm">
          <span className="font-bold text-granate">Et falta:</span> {suggestion.missing.join(", ")}
        </p>
      )}
    </div>
    <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
  </Link>
)
