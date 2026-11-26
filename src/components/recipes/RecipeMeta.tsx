import { Clock, Heart, Link2, Mic, Wheat } from "lucide-react"
import { mainIngredientsLabel } from "@/lib/mainIngredients"
import { sourceHost } from "@/lib/sourceUrl"
import type { Recipe } from "@/lib/types"

type Props = {
  recipe: Pick<Recipe, "minutes" | "mainIngredients"> & Partial<Pick<Recipe, "hasVoiceNote" | "sourceUrl" | "favorite">>
}

export const RecipeMeta = ({ recipe }: Props) => (
  <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-muted">
    {recipe.favorite && (
      <li className="flex items-center gap-1 text-granate">
        <Heart className="size-3.5 fill-granate" aria-hidden="true" />
        Preferida
      </li>
    )}
    {recipe.minutes !== null && (
      <li className="flex items-center gap-1">
        <Clock className="size-3.5" aria-hidden="true" />
        {recipe.minutes} min
      </li>
    )}
    {recipe.mainIngredients.length > 0 && (
      <li className="flex items-center gap-1">
        <Wheat className="size-3.5" aria-hidden="true" />
        {mainIngredientsLabel(recipe.mainIngredients)}
      </li>
    )}
    {recipe.sourceUrl && (
      <li className="flex min-w-0 max-w-full items-center gap-1">
        <Link2 className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{sourceHost(recipe.sourceUrl)}</span>
      </li>
    )}
    {recipe.hasVoiceNote && (
      <li className="flex items-center gap-1">
        <Mic className="size-3.5" aria-hidden="true" />
        Nota de veu
      </li>
    )}
  </ul>
)
