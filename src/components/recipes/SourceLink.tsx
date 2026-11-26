import { ExternalLink } from "lucide-react"
import { sourceHost } from "@/lib/sourceUrl"

type Props = {
  url: string
}

export const SourceLink = ({ url }: Props) => (
  <a href={url} target="_blank" rel="noreferrer" className="card flex items-center gap-3 p-4 transition hover:border-granate">
    <ExternalLink className="size-5 shrink-0 text-granate" aria-hidden="true" />
    <span className="flex-1">
      <span className="block font-semibold">Mira la recepta original</span>
      <span className="block text-sm text-muted">{sourceHost(url)}</span>
    </span>
  </a>
)
