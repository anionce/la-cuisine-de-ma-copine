import { useId, useState, type FormEvent } from "react"
import { Plus } from "lucide-react"
import { splitTyping, suggestIngredients } from "@/lib/ingredientSuggestions"
import { parseIngredients } from "@/lib/text"

type Props = {
  vocabulary: string[]
  added: string[]
  onAdd: (ingredients: string[]) => void
}

export const FridgeInput = ({ vocabulary, added, onAdd }: Props) => {
  const inputId = useId()
  const [text, setText] = useState("")
  const { finished, current } = splitTyping(text)
  const suggestions = suggestIngredients(current, vocabulary, [...added, ...finished])

  const addAll = (ingredients: string[]) => {
    if (ingredients.length === 0) return
    onAdd(ingredients)
    setText("")
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    addAll(parseIngredients(text))
  }

  return (
    <div className="space-y-2">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <label className="sr-only" htmlFor={inputId}>
          Afegeix un ingredient que tens
        </label>
        <input
          id={inputId}
          className="field"
          placeholder="Tomàquet, ceba…"
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit" className="btn-primary shrink-0" disabled={!text.trim()} aria-label="Afegeix">
          <Plus className="size-4" />
        </button>
      </form>
      {suggestions.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label="Suggeriments">
          {suggestions.map((suggestion) => (
            <li key={suggestion}>
              <button type="button" className="chip border-dashed" onClick={() => addAll([...finished, suggestion])}>
                + {suggestion}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
