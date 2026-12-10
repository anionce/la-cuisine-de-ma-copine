import { useState } from "react"
import { Mic, Square, Trash2 } from "lucide-react"
import { AudioPlayer } from "@/components/recipes/AudioPlayer"
import { useVoiceNote } from "@/hooks/useVoiceNote"
import { isVoiceRecordingSupported, useVoiceRecorder } from "@/hooks/useVoiceRecorder"
import { blobToDataUrl, fitsInStorage, formatDuration, MAX_VOICE_NOTE_SECONDS } from "@/lib/media"
import type { VoiceNoteChange } from "@/lib/recipeForm"

type Props = {
  recipeId: string | null
  hasSavedNote: boolean
  change: VoiceNoteChange
  onChange: (change: VoiceNoteChange) => void
}

export const VoiceNoteField = ({ recipeId, hasSavedNote, change, onChange }: Props) => {
  const showsSavedNote = change.kind === "keep" && hasSavedNote
  const saved = useVoiceNote(showsSavedNote ? recipeId : null)
  const recorder = useVoiceRecorder()
  const [error, setError] = useState<string | null>(null)

  const audio = change.kind === "replace" ? change.audio : showsSavedNote ? saved.audio : null

  const handleRecorded = async (blob: Blob) => {
    try {
      const dataUrl = await blobToDataUrl(blob)
      if (fitsInStorage(dataUrl)) onChange({ kind: "replace", audio: dataUrl })
      else setError("La nota és massa llarga. Prova de fer-la més curta.")
    } catch {
      setError("No s'ha pogut desar la gravació.")
    }
  }

  const handleStart = () => {
    setError(null)
    void recorder.start(handleRecorded)
  }

  const renderControls = () => {
    if (recorder.isRecording) {
      return (
        <button type="button" className="btn-primary" onClick={recorder.stop}>
          <Square className="size-4" aria-hidden="true" />
          Atura ({formatDuration(recorder.elapsed)} / {formatDuration(MAX_VOICE_NOTE_SECONDS)})
        </button>
      )
    }
    if (showsSavedNote && saved.loading) return <p className="text-sm text-muted">Carregant la nota…</p>
    if (audio) {
      return (
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <AudioPlayer src={audio} />
          </div>
          <button type="button" className="btn-icon" aria-label="Esborra la nota de veu" onClick={() => onChange({ kind: "remove" })}>
            <Trash2 className="size-4" />
          </button>
        </div>
      )
    }
    if (!isVoiceRecordingSupported()) {
      return <p className="text-sm text-muted">Aquest navegador no permet gravar notes de veu.</p>
    }
    return (
      <button type="button" className="btn-ghost" onClick={handleStart}>
        <Mic className="size-4" aria-hidden="true" />
        Grava una nota de veu
      </button>
    )
  }

  return (
    <fieldset>
      <legend className="field-label">Nota de veu</legend>
      <p className="mb-2 text-xs text-muted">Explica-la com si l'estiguessis cuinant. Màxim un minut i mig.</p>
      {renderControls()}
      {(error ?? recorder.error) && (
        <p role="alert" className="mt-1 text-sm text-granate">
          {error ?? recorder.error}
        </p>
      )}
    </fieldset>
  )
}
