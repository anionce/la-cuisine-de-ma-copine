import { Link } from "react-router-dom"
import { Bird } from "@/components/decor/Bird"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import type { Recipe } from "@/lib/types"

type Props = {
  recipe: Recipe
}

export const RecipeCard = ({ recipe }: Props) => (
  <Link to={`/receptes/${recipe.id}`} className="card flex h-full flex-col overflow-hidden transition hover:border-granate">
    {recipe.photo ? (
      <img src={recipe.photo} alt="" className="aspect-[4/3] w-full object-cover" />
    ) : (
      <div className="flex aspect-[4/3] items-center justify-center bg-cream">
        <Bird className="w-14 opacity-60" color="var(--color-sage)" />
      </div>
    )}
    <div className="flex flex-1 flex-col gap-1.5 p-3">
      <h2 className="text-base leading-snug">{recipe.title}</h2>
      <RecipeMeta recipe={recipe} />
    </div>
  </Link>
)
