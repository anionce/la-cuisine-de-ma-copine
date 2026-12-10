import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Pencil, Trash2 } from "lucide-react"
import { FavoriteButton } from "@/components/recipes/FavoriteButton"
import { IngredientsCard } from "@/components/recipes/IngredientsCard"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import { SourceLink } from "@/components/recipes/SourceLink"
import { VoiceNotePlayer } from "@/components/recipes/VoiceNotePlayer"
import { EmptyState } from "@/components/ui/EmptyState"
import { useKitchen } from "@/hooks/useKitchen"
import { deleteRecipe } from "@/lib/recipeActions"
import { useKitchenStore } from "@/store/useKitchenStore"

export const RecipePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { repository, canEdit } = useKitchen()
  const recipe = useKitchenStore((state) => state.recipes.find((entry) => entry.id === id))
  const loaded = useKitchenStore((state) => state.loaded)
  const [notice, setNotice] = useState<string | null>(null)

  if (!loaded) return <p className="text-muted">Carregant…</p>
  if (!recipe) return <EmptyState title="Aquesta recepta ja no hi és" />

  const handleDelete = async () => {
    if (!window.confirm(`Segur que vols esborrar «${recipe.title}»?`)) return
    try {
      await deleteRecipe(repository, recipe)
      navigate("/", { replace: true })
    } catch {
      setNotice("No s'ha pogut esborrar la recepta.")
    }
  }

  return (
    <article className="space-y-5">
      <div className="flex items-center justify-between">
        <Link to="/" className="btn-icon" aria-label="Torna a les receptes">
          <ArrowLeft className="size-5" />
        </Link>
        {canEdit && (
          <div className="flex gap-1">
            <FavoriteButton recipe={recipe} />
            <Link to={`/receptes/${recipe.id}/edita`} className="btn-icon" aria-label="Edita la recepta">
              <Pencil className="size-4" />
            </Link>
            <button type="button" className="btn-icon" aria-label="Esborra la recepta" onClick={handleDelete}>
              <Trash2 className="size-4" />
            </button>
          </div>
        )}
      </div>
      {notice && <p role="alert" className="text-sm font-semibold text-granate">{notice}</p>}
      {recipe.photo && <img src={recipe.photo} alt="" className="aspect-[4/3] w-full rounded-3xl object-cover" />}
      <header className="space-y-2">
        <h1 className="text-3xl leading-tight">{recipe.title}</h1>
        <RecipeMeta recipe={recipe} />
        {recipe.authorName && <p className="text-xs text-muted">Recepta de {recipe.authorName}</p>}
      </header>
      {recipe.sourceUrl && <SourceLink url={recipe.sourceUrl} />}
      {recipe.hasVoiceNote && <VoiceNotePlayer recipeId={recipe.id} />}
      {recipe.ingredients.length > 0 && <IngredientsCard ingredients={recipe.ingredients} />}
      {recipe.body && (
        <section className="space-y-2">
          <h2 className="text-lg">Com es fa</h2>
          <p className="whitespace-pre-line leading-relaxed">{recipe.body}</p>
        </section>
      )}
    </article>
  )
}
