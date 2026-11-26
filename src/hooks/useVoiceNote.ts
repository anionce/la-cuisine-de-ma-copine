import { useEffect, useState } from "react"
import { useKitchen } from "@/hooks/useKitchen"

type LoadedNote = { recipeId: string; audio: string | null; failed: boolean }

export const useVoiceNote = (recipeId: string | null) => {
  const { repository } = useKitchen()
  const [loaded, setLoaded] = useState<LoadedNote | null>(null)

  useEffect(() => {
    if (!recipeId) return
    let active = true
    repository
      .get("voiceNotes", recipeId)
      .then((note) => active && setLoaded({ recipeId, audio: note?.audio ?? null, failed: false }))
      .catch(() => active && setLoaded({ recipeId, audio: null, failed: true }))
    return () => {
      active = false
    }
  }, [recipeId, repository])

  const current = loaded?.recipeId === recipeId ? loaded : null
  return {
    audio: current?.audio ?? null,
    loading: recipeId !== null && current === null,
    failed: current?.failed ?? false,
  }
}
