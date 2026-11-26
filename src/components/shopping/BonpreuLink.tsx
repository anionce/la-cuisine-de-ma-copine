import { ExternalLink } from "lucide-react"
import { bonpreuSearchUrl } from "@/lib/shopping"

type Props = {
  productName: string
}

export const BonpreuLink = ({ productName }: Props) => (
  <a
    href={bonpreuSearchUrl(productName)}
    target="_blank"
    rel="noreferrer"
    className="btn-icon"
    aria-label={`Busca ${productName} a Bonpreu`}
  >
    <ExternalLink className="size-4" />
  </a>
)
