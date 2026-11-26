import { useNavigate, useParams } from "react-router-dom"
import { RecipeForm } from "@/components/recipes/RecipeForm"
import { EmptyState } from "@/components/ui/EmptyState"
import { useKitchen } from "@/hooks/useKitchen"
import { useKitchenStore } from "@/store/useKitchenStore"

export const RecipeEditorPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { canEdit } = useKitchen()
  const recipe = useKitchenStore((state) => state.recipes.find((entry) => entry.id === id))
  const loaded = useKitchenStore((state) => state.loaded)

  if (!canEdit) return <EmptyState title="En mode lectura no es poden editar receptes" />
  if (id && !loaded) return <p className="text-muted">Carregant…</p>
  if (id && !recipe) return <EmptyState title="Aquesta recepta ja no hi és" />

  return (
    <section className="space-y-4">
      <h1 className="text-3xl">{recipe ? "Edita la recepta" : "Nova recepta"}</h1>
      <RecipeForm
        key={recipe?.id ?? "new"}
        recipe={recipe}
        onSaved={(savedId) => navigate(`/receptes/${savedId}`, { replace: true })}
        onCancel={() => navigate(recipe ? `/receptes/${recipe.id}` : "/")}
      />
    </section>
  )
}
