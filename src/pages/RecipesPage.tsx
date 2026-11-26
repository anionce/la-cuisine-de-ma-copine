import { useState } from "react"
import { Link } from "react-router-dom"
import { Heart, Plus, Search } from "lucide-react"
import { RecipeCard } from "@/components/recipes/RecipeCard"
import { EmptyState } from "@/components/ui/EmptyState"
import { useKitchen } from "@/hooks/useKitchen"
import { filterRecipes } from "@/lib/recipes"
import { useKitchenStore } from "@/store/useKitchenStore"

export const RecipesPage = () => {
  const { canEdit } = useKitchen()
  const recipes = useKitchenStore((state) => state.recipes)
  const loaded = useKitchenStore((state) => state.loaded)
  const [query, setQuery] = useState("")
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const visible = filterRecipes(recipes, query, onlyFavorites)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl">Receptes</h1>
        {canEdit && (
          <Link to="/receptes/nova" className="btn-primary">
            <Plus className="size-4" aria-hidden="true" />
            Nova recepta
          </Link>
        )}
      </div>
      {recipes.length > 0 && (
        <div className="space-y-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <label className="sr-only" htmlFor="recipe-search">
              Busca una recepta
            </label>
            <input
              id="recipe-search"
              type="search"
              className="field pl-10"
              placeholder="Busca per nom o ingredient"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <button
            type="button"
            className="chip flex items-center gap-1.5"
            aria-pressed={onlyFavorites}
            onClick={() => setOnlyFavorites((current) => !current)}
          >
            <Heart className="size-3.5" aria-hidden="true" />
            Només preferides
          </button>
        </div>
      )}
      {!loaded ? (
        <p className="text-muted">Carregant receptes…</p>
      ) : visible.length === 0 ? (
        <EmptyState title={recipes.length === 0 ? "Encara no hi ha cap recepta" : "Cap recepta coincideix"}>
          {recipes.length === 0 && "Comenceu amb el vostre plat preferit!"}
        </EmptyState>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {visible.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
