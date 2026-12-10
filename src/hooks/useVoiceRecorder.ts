import { useEffect, useRef, useState } from "react"
import { MAX_VOICE_NOTE_SECONDS, VOICE_NOTE_BITS_PER_SECOND } from "@/lib/media"

const MIME_CANDIDATES = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"]
const VOICE_CONSTRAINTS: MediaTrackConstraints = {
  channelCount: 1,
  echoCancellation: true,
  noiseSuppression: true,
  autoGainControl: true,
}
const TICK_MS = 250
const MS_PER_SECOND = 1000

const pickMimeType = () => MIME_CANDIDATES.find((type) => MediaRecorder.isTypeSupported(type))

export const isVoiceRecordingSupported = () =>
  typeof MediaRecorder !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia)

export const useVoiceRecorder = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const timerRef = useRef<number | undefined>(undefined)

  const stop = () => {
    window.clearInterval(timerRef.current)
    if (recorderRef.current?.state === "recording") recorderRef.current.stop()
  }

  useEffect(
    () => () => {
      window.clearInterval(timerRef.current)
      const recorder = recorderRef.current
      if (recorder?.state !== "recording") return
      recorder.onstop = () => recorder.stream.getTracks().forEach((track) => track.stop())
      recorder.stop()
    },
    [],
  )

  const start = async (onRecorded: (audio: Blob) => void) => {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: VOICE_CONSTRAINTS })
      const recorder = new MediaRecorder(stream, {
        mimeType: pickMimeType(),
        audioBitsPerSecond: VOICE_NOTE_BITS_PER_SECOND,
      })
      const chunks: Blob[] = []
      recorder.ondataavailable = (event) => chunks.push(event.data)
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop())
        setIsRecording(false)
        onRecorded(new Blob(chunks, { type: recorder.mimeType }))
      }
      recorder.start()
      recorderRef.current = recorder
      const startedAt = Date.now()
      setElapsed(0)
      setIsRecording(true)
      timerRef.current = window.setInterval(() => {
        const seconds = (Date.now() - startedAt) / MS_PER_SECOND
        setElapsed(seconds)
        if (seconds >= MAX_VOICE_NOTE_SECONDS) stop()
      }, TICK_MS)
    } catch {
      setError("No s'ha pogut fer servir el micròfon. Revisa els permisos del navegador.")
    }
  }

  return { isRecording, elapsed, error, start, stop }
}
