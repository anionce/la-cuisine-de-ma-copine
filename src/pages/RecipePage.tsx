import { useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Pencil, ShoppingBasket, Trash2 } from "lucide-react"
import { FavoriteButton } from "@/components/recipes/FavoriteButton"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import { SourceLink } from "@/components/recipes/SourceLink"
import { VoiceNotePlayer } from "@/components/recipes/VoiceNotePlayer"
import { EmptyState } from "@/components/ui/EmptyState"
import { useKitchen } from "@/hooks/useKitchen"
import { deleteRecipe } from "@/lib/recipeActions"
import { addShoppingItems } from "@/lib/shoppingActions"
import { useKitchenStore } from "@/store/useKitchenStore"

export const RecipePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { repository, canEdit } = useKitchen()
  const recipe = useKitchenStore((state) => state.recipes.find((entry) => entry.id === id))
  const loaded = useKitchenStore((state) => state.loaded)
  const shopping = useKitchenStore((state) => state.shopping)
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

  const handleAddToShopping = async () => {
    try {
      const added = await addShoppingItems(repository, recipe.ingredients, shopping)
      setNotice(added > 0 ? `Afegits ${added} ingredients a la llista` : "Ja ho teniu tot a la llista")
    } catch {
      setNotice("No s'han pogut afegir els ingredients.")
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
      {recipe.photo && <img src={recipe.photo} alt="" className="aspect-[4/3] w-full rounded-3xl object-cover" />}
      <header className="space-y-2">
        <h1 className="text-3xl leading-tight">{recipe.title}</h1>
        <RecipeMeta recipe={recipe} />
        {recipe.authorName && <p className="text-xs text-muted">Recepta de {recipe.authorName}</p>}
      </header>
      {recipe.sourceUrl && <SourceLink url={recipe.sourceUrl} />}
      {recipe.hasVoiceNote && <VoiceNotePlayer recipeId={recipe.id} />}
      {recipe.ingredients.length > 0 && (
        <section className="card space-y-3 p-4">
          <h2 className="text-lg">Ingredients</h2>
          <ul className="list-inside list-disc space-y-1 marker:text-mustard">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          {canEdit && (
            <button type="button" className="btn-ghost" onClick={handleAddToShopping}>
              <ShoppingBasket className="size-4" aria-hidden="true" />
              Afegeix-los a la llista
            </button>
          )}
          {notice && <p role="status" className="text-sm text-sage">{notice}</p>}
        </section>
      )}
      {recipe.body && (
        <section className="space-y-2">
          <h2 className="text-lg">Com es fa</h2>
          <p className="whitespace-pre-line leading-relaxed">{recipe.body}</p>
        </section>
      )}
    </article>
  )
}
