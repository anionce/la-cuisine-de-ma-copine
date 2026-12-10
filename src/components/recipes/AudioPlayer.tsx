import { useRef, useState, type CSSProperties } from "react"
import { Pause, Play } from "lucide-react"
import { formatDuration, progressPercent } from "@/lib/media"

type Props = {
  src: string
}

const UNKNOWN_DURATION_SEEK = Number.MAX_SAFE_INTEGER

export const AudioPlayer = ({ src }: Props) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const progress = progressPercent(current, duration)

  const readDuration = () => {
    const audio = audioRef.current
    if (!audio) return
    if (Number.isFinite(audio.duration)) {
      setDuration(audio.duration)
      return
    }
    audio.currentTime = UNKNOWN_DURATION_SEEK
  }

  const handleDurationChange = () => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return
    setDuration(audio.duration)
    if (audio.currentTime > audio.duration - 1 && !playing) audio.currentTime = 0
  }

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) await audio.play()
    else audio.pause()
  }

  const seek = (seconds: number) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = seconds
    setCurrent(seconds)
  }

  return (
    <div className="flex items-center gap-3">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={readDuration}
        onDurationChange={handleDurationChange}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-granate text-paper transition hover:bg-granate-dark"
        aria-label={playing ? "Pausa" : "Reprodueix"}
        onClick={toggle}
      >
        {playing ? <Pause className="size-5 fill-paper" /> : <Play className="ml-0.5 size-5 fill-paper" />}
      </button>
      <div className="flex flex-1 flex-col gap-1.5">
        <input
          type="range"
          className="audio-range"
          aria-label="Posició de la nota de veu"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(current, duration || 0)}
          style={{ "--progress": `${progress}%` } as CSSProperties}
          onChange={(event) => seek(Number(event.target.value))}
        />
        <span className="text-xs font-semibold text-muted">
          {formatDuration(current)} / {duration ? formatDuration(duration) : "–:––"}
        </span>
      </div>
    </div>
  )
}
