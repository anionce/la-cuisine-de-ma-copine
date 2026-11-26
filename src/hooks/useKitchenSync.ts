import { useEffect } from "react"
import type { KitchenRepository } from "@/lib/repository"
import { fromStoredRecipe } from "@/lib/storedRecipe"
import { useKitchenStore } from "@/store/useKitchenStore"

const LOAD_ERROR = "No s'han pogut carregar les dades. Revisa la connexió."

export const useKitchenSync = (repository: KitchenRepository) => {
  useEffect(() => {
    const { setRecipes, setPantry, setShopping, setError, reset } = useKitchenStore.getState()
    reset()
    const onError = () => setError(LOAD_ERROR)
    const unsubscribers = [
      repository.subscribe("recipes", (recipes) => setRecipes(recipes.map(fromStoredRecipe)), onError),
      repository.subscribe("pantry", setPantry, onError),
      repository.subscribe("shopping", setShopping, onError),
    ]
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe())
  }, [repository])
}
