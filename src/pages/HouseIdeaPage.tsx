import { Link, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { IngredientsCard } from "@/components/recipes/IngredientsCard"
import { RecipeMeta } from "@/components/recipes/RecipeMeta"
import { EmptyState } from "@/components/ui/EmptyState"
import { findHouseIdea } from "@/lib/houseIdeas"

export const HouseIdeaPage = () => {
  const { id } = useParams()
  const idea = findHouseIdea(id)

  if (!idea) return <EmptyState title="Aquesta idea no existeix" />

  return (
    <article className="space-y-5">
      <Link to="/idees" className="btn-icon" aria-label="Torna a les idees">
        <ArrowLeft className="size-5" />
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl leading-tight">{idea.title}</h1>
        <RecipeMeta recipe={idea} />
        <p className="text-xs text-muted">Idea de la casa</p>
      </header>
      <IngredientsCard ingredients={idea.ingredients} />
      <section className="space-y-2">
        <h2 className="text-lg">Com es fa</h2>
        <ol className="list-inside list-decimal space-y-2 leading-relaxed marker:font-bold marker:text-granate">
          {idea.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
    </article>
  )
}
