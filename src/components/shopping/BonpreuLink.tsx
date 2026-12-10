import { ExternalLink } from "lucide-react"
import { bonpreuSearchUrl } from "@/lib/shopping"

type Props = {
  productName: string
  productUrl?: string | null
}

export const BonpreuLink = ({ productName, productUrl }: Props) => (
  <a
    href={productUrl ?? bonpreuSearchUrl(productName)}
    target="_blank"
    rel="noreferrer"
    className={`btn-icon ${productUrl ? "text-granate" : ""}`}
    aria-label={productUrl ? `Obre ${productName} a Bonpreu` : `Busca ${productName} a Bonpreu`}
  >
    <ExternalLink className="size-4" />
  </a>
)
