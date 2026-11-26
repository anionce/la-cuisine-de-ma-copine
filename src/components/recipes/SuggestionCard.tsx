import type { ReactNode } from "react"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import type { HouseIdea } from "@/lib/houseIdeas"
import type { Suggestion } from "@/lib/suggestions"

type Props = {
  suggestion: Suggestion<HouseIdea>
  title: ReactNode
}

export const SuggestionCard = ({ suggestion, title }: Props) => (
  <article className="card space-y-2 p-4">
    <h3 className="text-lg leading-snug">{title}</h3>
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
  </article>
)
