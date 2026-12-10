import { Mic } from "lucide-react"
import { AudioPlayer } from "@/components/recipes/AudioPlayer"
import { useVoiceNote } from "@/hooks/useVoiceNote"

type Props = {
  recipeId: string
}

export const VoiceNotePlayer = ({ recipeId }: Props) => {
  const { audio, loading, failed } = useVoiceNote(recipeId)

  return (
    <section className="card flex flex-col gap-2 p-4">
      <h2 className="flex items-center gap-2 text-lg">
        <Mic className="size-4" aria-hidden="true" />
        Nota de veu
      </h2>
      {loading && <p className="text-sm text-muted">Carregant la nota…</p>}
      {failed && <p className="text-sm text-granate">No s'ha pogut carregar la nota de veu.</p>}
      {audio && <AudioPlayer src={audio} />}
    </section>
  )
}
